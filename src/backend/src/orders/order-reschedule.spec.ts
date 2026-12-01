import { BadRequestException, ConflictException, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { PrismaService } from '../prisma/prisma.service';
import { OrdersService } from './orders.service';
import { RescheduleOrderDto } from './order.dto';
import { isAllowedOrderTransition, ORDER_STATES } from './order-status';

// US-024 / HGR-43: reprogramar pedidos no entregados.
const orderId = '00000000-0000-4000-8000-000000000101';
const stopId = '00000000-0000-4000-8000-000000000102';
const routeId = '00000000-0000-4000-8000-000000000103';
const actor = '00000000-0000-4000-8000-000000000104';
const oldStart = new Date('2026-11-20T14:00:00Z'); const oldEnd = new Date('2026-11-20T16:00:00Z');
// 10:00–12:00 en Lima, en un día futuro.
const window = { ventana_inicio: '2030-03-04T10:00:00-05:00', ventana_fin: '2030-03-04T12:00:00-05:00' };

const tx = {
  $queryRaw: jest.fn(),
  pedido: { findUnique: jest.fn(), updateMany: jest.fn() },
  paradaRuta: { findFirst: jest.fn() },
  reprogramacionPedido: { count: jest.fn(), create: jest.fn() },
};
const prisma = {
  pedido: { findUnique: jest.fn() },
  paradaRuta: { findFirst: jest.fn() },
  $transaction: jest.fn(),
};
let service: OrdersService;

beforeEach(() => {
  jest.resetAllMocks();
  prisma.$transaction.mockImplementation((operation: (db: typeof tx) => unknown) => operation(tx));
  tx.pedido.findUnique.mockResolvedValue({ estado: 'NO_ENTREGADO', ventana_inicio: oldStart, ventana_fin: oldEnd });
  tx.paradaRuta.findFirst.mockResolvedValue({ parada_id: stopId, causa_no_entrega: 'Cliente ausente' });
  tx.reprogramacionPedido.count.mockResolvedValue(0);
  tx.pedido.updateMany.mockResolvedValue({ count: 1 });
  prisma.pedido.findUnique.mockResolvedValue({ pedido_id: orderId, estado: 'PENDIENTE', cliente: {}, reprogramaciones: [] });
  prisma.paradaRuta.findFirst.mockResolvedValue(null);
  service = new OrdersService(prisma as unknown as PrismaService, {} as never);
});

describe('transiciones del estado NO_ENTREGADO', () => {
  it('es un estado de pedido conocido', () => expect(ORDER_STATES).toContain('NO_ENTREGADO'));
  it('a mano solo admite la cancelación', () => {
    expect(isAllowedOrderTransition('NO_ENTREGADO', 'CANCELADO')).toBe(true);
    expect(isAllowedOrderTransition('NO_ENTREGADO', 'PENDIENTE')).toBe(false);
    expect(isAllowedOrderTransition('NO_ENTREGADO', 'EN_RUTA')).toBe(false);
  });
  it.each(['PENDIENTE', 'EN_PREPARACION', 'EN_RUTA', 'ENTREGADO', 'CANCELADO'])('nadie llega a NO_ENTREGADO a mano desde %s', from => {
    expect(isAllowedOrderTransition(from, 'NO_ENTREGADO')).toBe(false);
  });
});

describe('Escenario 1: reprogramar un pedido no entregado', () => {
  it('registra el intento con la ventana anterior y devuelve el pedido a PENDIENTE con la nueva', async () => {
    tx.reprogramacionPedido.count.mockResolvedValue(1);
    const result = await service.reschedule(orderId, { ...window, observaciones: 'Cliente pide la mañana' }, actor);
    expect(tx.$queryRaw).toHaveBeenCalled();
    expect(tx.paradaRuta.findFirst).toHaveBeenCalledWith(expect.objectContaining({ where: { pedido_id: orderId, estado_entrega: 'NO_ENTREGADA', reprogramacion: null } }));
    expect(tx.reprogramacionPedido.create).toHaveBeenCalledWith({ data: {
      pedido_id: orderId, parada_id: stopId, intento: 2, causa_no_entrega: 'Cliente ausente',
      ventana_anterior_inicio: oldStart, ventana_anterior_fin: oldEnd,
      ventana_nueva_inicio: new Date('2030-03-04T15:00:00Z'), ventana_nueva_fin: new Date('2030-03-04T17:00:00Z'),
      observaciones: 'Cliente pide la mañana', reprogramado_por: actor,
    } });
    expect(tx.pedido.updateMany).toHaveBeenCalledWith({ where: { pedido_id: orderId, estado: 'NO_ENTREGADO' }, data: { estado: 'PENDIENTE', ventana_inicio: new Date('2030-03-04T15:00:00Z'), ventana_fin: new Date('2030-03-04T17:00:00Z') } });
    expect(result.estado).toBe('PENDIENTE');
  });

  it('el primer intento es el número 1 y las observaciones son opcionales', async () => {
    await service.reschedule(orderId, window, actor);
    expect(tx.reprogramacionPedido.create).toHaveBeenCalledWith({ data: expect.objectContaining({ intento: 1, observaciones: null }) });
  });
});

describe('Escenario 2: reprogramación rechazada sin cambios', () => {
  it.each([
    ['una ventana que ya empezó', { ventana_inicio: '2020-01-06T10:00:00-05:00', ventana_fin: '2020-01-06T12:00:00-05:00' }, 'futuro'],
    ['un fin anterior al inicio', { ventana_inicio: '2030-03-04T12:00:00-05:00', ventana_fin: '2030-03-04T10:00:00-05:00' }, 'fin posterior'],
    ['una hora fuera de atención', { ventana_inicio: '2030-03-04T21:00:00-05:00', ventana_fin: '2030-03-04T22:00:00-05:00' }, 'horario de atención'],
    ['una ventana que empieza en el almuerzo', { ventana_inicio: '2030-03-04T13:15:00-05:00', ventana_fin: '2030-03-04T15:00:00-05:00' }, 'horario de atención'],
  ])('rechaza %s con 400', async (_case, dto, message) => {
    await expect(service.reschedule(orderId, dto, actor)).rejects.toThrow(message);
    await expect(service.reschedule(orderId, dto, actor)).rejects.toBeInstanceOf(BadRequestException);
    expect(prisma.$transaction).not.toHaveBeenCalled();
  });

  it('responde 404 si el pedido no existe', async () => {
    tx.pedido.findUnique.mockResolvedValue(null);
    await expect(service.reschedule(orderId, window, actor)).rejects.toBeInstanceOf(NotFoundException);
    expect(tx.reprogramacionPedido.create).not.toHaveBeenCalled();
  });

  it.each(['PENDIENTE', 'EN_RUTA', 'ENTREGADO', 'CANCELADO'])('responde 409 si el pedido está %s', async estado => {
    tx.pedido.findUnique.mockResolvedValue({ estado, ventana_inicio: oldStart, ventana_fin: oldEnd });
    await expect(service.reschedule(orderId, window, actor)).rejects.toThrow('No entregado');
    expect(tx.reprogramacionPedido.create).not.toHaveBeenCalled();
    expect(tx.pedido.updateMany).not.toHaveBeenCalled();
  });

  it('responde 409 si no queda un intento fallido sin reprogramar', async () => {
    tx.paradaRuta.findFirst.mockResolvedValue(null);
    await expect(service.reschedule(orderId, window, actor)).rejects.toBeInstanceOf(ConflictException);
    expect(tx.reprogramacionPedido.create).not.toHaveBeenCalled();
  });

  it('responde 409 si otra persona lo reprogramó al mismo tiempo', async () => {
    tx.reprogramacionPedido.create.mockRejectedValue(new Prisma.PrismaClientKnownRequestError('duplicado', { code: 'P2002', clientVersion: 'test' }));
    await expect(service.reschedule(orderId, window, actor)).rejects.toThrow('ya se reprogramó');
  });

  it('responde 409 si el pedido cambió de estado durante la transacción', async () => {
    tx.pedido.updateMany.mockResolvedValue({ count: 0 });
    await expect(service.reschedule(orderId, window, actor)).rejects.toBeInstanceOf(ConflictException);
  });
});

describe('detalle del pedido con su trazabilidad', () => {
  it('incluye las reprogramaciones con su autor y el último intento fallido', async () => {
    const atendido = new Date('2026-11-20T15:10:00Z');
    prisma.pedido.findUnique.mockResolvedValue({ pedido_id: orderId, estado: 'PENDIENTE', cliente: {}, reprogramaciones: [{ reprogramacion_id: 'r1', intento: 1, reprogramador: { email: 'operador@example.test' } }] });
    prisma.paradaRuta.findFirst.mockResolvedValue({ parada_id: stopId, causa_no_entrega: 'Cliente ausente', atendido_en: atendido, ruta_version: { ruta_id: routeId } });
    const result = await service.get(orderId);
    expect(result.reprogramaciones).toEqual([{ reprogramacion_id: 'r1', intento: 1, reprogramado_por: 'operador@example.test' }]);
    expect(result.ultimo_intento_fallido).toEqual({ parada_id: stopId, ruta_id: routeId, causa_no_entrega: 'Cliente ausente', atendido_en: atendido });
  });
});

describe('validación del cuerpo', () => {
  const errors = async (body: object) => (await validate(plainToInstance(RescheduleOrderDto, body))).map(error => error.property);
  it('acepta una ventana con zona horaria y observaciones', async () => expect(await errors({ ...window, observaciones: '  Llamar antes  ' })).toEqual([]));
  it.each([
    [{ ...window, ventana_inicio: '2030-03-04 10:00' }, 'ventana_inicio'],
    [{ ...window, ventana_fin: '2030-03-04T12:00:00' }, 'ventana_fin'],
    [{ ...window, observaciones: 'x'.repeat(501) }, 'observaciones'],
    [{ ...window, observaciones: '   ' }, 'observaciones'],
  ])('rechaza %j', async (body, property) => expect(await errors(body)).toContain(property));
});
