import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { isUUID } from 'class-validator';
import { OrderQueryDto } from './order-query.dto';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto, RescheduleOrderDto } from './order.dto';
import { isAllowedOrderTransition, ORDER_STATES, UNDELIVERED_ORDER_STATE } from './order-status';
import { parseDeliveryWindow } from './order-window';
import { CoverageService } from '../coverage/coverage.service';
export const ORDER_LIST_SELECT = {
  pedido_id: true, estado: true, creado_en: true, ventana_inicio: true, ventana_fin: true,
  prioridad: true, tipo_producto: true, peso_kg: true, volumen_m3: true,
  cliente: { select: { nombre: true, direccion: true } },
} satisfies Prisma.PedidoSelect;

/** US-024: historial de reprogramaciones que acompaña al detalle del pedido. */
const RESCHEDULE_SELECT = {
  reprogramacion_id: true, intento: true, causa_no_entrega: true,
  ventana_anterior_inicio: true, ventana_anterior_fin: true, ventana_nueva_inicio: true, ventana_nueva_fin: true,
  observaciones: true, reprogramado_en: true, reprogramador: { select: { email: true } },
} satisfies Prisma.ReprogramacionPedidoSelect;
const NOT_RESCHEDULABLE = 'Solo se puede reprogramar un pedido en estado No entregado.';
const NO_FAILED_ATTEMPT = 'El pedido no tiene un intento de entrega fallido pendiente de reprogramar.';

@Injectable()
export class OrdersService {
  constructor(private readonly prisma: PrismaService, private readonly coverage: CoverageService) {}
  async list(query: OrderQueryDto) {
    const { page, pageSize, search, estado, prioridad, tipo_producto } = query;
    const where: Prisma.PedidoWhereInput = {
      ...(estado ? { estado } : {}), ...(prioridad ? { prioridad } : {}), ...(tipo_producto ? { tipo_producto } : {}),
      ...(search ? { OR: [
        { cliente: { nombre: { contains: search, mode: 'insensitive' } } },
        { cliente: { direccion: { contains: search, mode: 'insensitive' } } },
        ...(isUUID(search) ? [{ pedido_id: search }] : []),
      ] } : {}),
    };
    const [items, total] = await this.prisma.$transaction([
      // Green IT (área 1): solo las columnas que muestra el listado; el detalle conserva el pedido completo.
      this.prisma.pedido.findMany({ where, select: ORDER_LIST_SELECT, orderBy: [{ creado_en: 'desc' }, { pedido_id: 'desc' }], skip: (page - 1) * pageSize, take: pageSize }),
      this.prisma.pedido.count({ where }),
    ], { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead });
    return { items, total, page, pageSize };
  }
  async get(id: string) {
    const pedido = await this.prisma.pedido.findUnique({ where: { pedido_id: id }, include: { cliente: true, reprogramaciones: { orderBy: { intento: 'asc' }, select: RESCHEDULE_SELECT } } });
    if (!pedido) throw new NotFoundException('Pedido no encontrado.');
    const failed = await this.prisma.paradaRuta.findFirst({
      where: { pedido_id: id, estado_entrega: 'NO_ENTREGADA' },
      orderBy: [{ atendido_en: { sort: 'desc', nulls: 'last' } }, { parada_id: 'desc' }],
      select: { parada_id: true, causa_no_entrega: true, atendido_en: true, ruta_version: { select: { ruta_id: true } } },
    });
    const { reprogramaciones, ...order } = pedido;
    return {
      ...order,
      reprogramaciones: reprogramaciones.map(({ reprogramador, ...item }) => ({ ...item, reprogramado_por: reprogramador?.email ?? null })),
      ultimo_intento_fallido: failed ? { parada_id: failed.parada_id, ruta_id: failed.ruta_version.ruta_id, causa_no_entrega: failed.causa_no_entrega ?? '', atendido_en: failed.atendido_en } : null,
    };
  }
  /**
   * US-024: reprograma un pedido NO_ENTREGADO con una ventana futura.
   * Registra el intento fallido (causa y ventana anterior) y devuelve el pedido a PENDIENTE,
   * de modo que vuelve a ser candidato de planificación en su nueva ventana.
   */
  async reschedule(id: string, dto: RescheduleOrderDto, actor: string) {
    const { inicio, fin } = parseDeliveryWindow(dto.ventana_inicio, dto.ventana_fin);
    if (inicio.getTime() <= Date.now()) throw new BadRequestException('La nueva ventana de entrega debe empezar en el futuro.');
    try {
      await this.prisma.$transaction(async tx => {
        await tx.$queryRaw`SELECT pedido_id FROM pedidos WHERE pedido_id=${id}::uuid FOR UPDATE`;
        const order = await tx.pedido.findUnique({ where: { pedido_id: id }, select: { estado: true, ventana_inicio: true, ventana_fin: true } });
        if (!order) throw new NotFoundException('Pedido no encontrado.');
        if (order.estado !== UNDELIVERED_ORDER_STATE) throw new ConflictException(NOT_RESCHEDULABLE);
        const stop = await tx.paradaRuta.findFirst({
          where: { pedido_id: id, estado_entrega: 'NO_ENTREGADA', reprogramacion: null },
          orderBy: [{ atendido_en: { sort: 'desc', nulls: 'last' } }, { parada_id: 'desc' }],
          select: { parada_id: true, causa_no_entrega: true },
        });
        if (!stop) throw new ConflictException(NO_FAILED_ATTEMPT);
        const intento = await tx.reprogramacionPedido.count({ where: { pedido_id: id } }) + 1;
        await tx.reprogramacionPedido.create({ data: {
          pedido_id: id, parada_id: stop.parada_id, intento, causa_no_entrega: stop.causa_no_entrega ?? 'No informada',
          ventana_anterior_inicio: order.ventana_inicio, ventana_anterior_fin: order.ventana_fin,
          ventana_nueva_inicio: inicio, ventana_nueva_fin: fin, observaciones: dto.observaciones ?? null, reprogramado_por: actor,
        } });
        const changed = await tx.pedido.updateMany({ where: { pedido_id: id, estado: UNDELIVERED_ORDER_STATE }, data: { estado: 'PENDIENTE', ventana_inicio: inicio, ventana_fin: fin } });
        if (changed.count !== 1) throw new ConflictException(NOT_RESCHEDULABLE);
      });
    } catch (cause) {
      if (cause instanceof Prisma.PrismaClientKnownRequestError && cause.code === 'P2002') throw new ConflictException('El pedido ya se reprogramó. Recarga el detalle antes de reintentar.');
      throw cause;
    }
    return this.get(id);
  }
  async updateStatus(id: string, nextState: string) {
    if (!ORDER_STATES.includes(nextState as typeof ORDER_STATES[number])) throw new BadRequestException('Estado de pedido no permitido.');
    const current = await this.prisma.pedido.findUnique({ where: { pedido_id: id }, select: { estado: true } });
    if (!current) throw new NotFoundException('Pedido no encontrado.');
    if (!isAllowedOrderTransition(current.estado, nextState as typeof ORDER_STATES[number])) {
      throw new ConflictException(`No se permite la transición de ${current.estado} a ${nextState}.`);
    }
    return this.prisma.pedido.update({ where: { pedido_id: id }, data: { estado: nextState }, include: { cliente: true } });
  }
  create(dto: CreateOrderDto) {
    const { inicio, fin } = parseDeliveryWindow(dto.ventana_inicio, dto.ventana_fin);
    const point = this.coverage.assertDelivery(dto.cliente);
    return this.prisma.$transaction(async tx => {
      const cliente = await tx.cliente.create({ data: { ...dto.cliente, ...point }, select: { cliente_id: true } });
      return tx.pedido.create({ data: { cliente_id: cliente.cliente_id, peso_kg: dto.peso_kg, volumen_m3: dto.volumen_m3 ?? null, descripcion_carga: dto.descripcion_carga ?? null, ventana_inicio: inicio, ventana_fin: fin, prioridad: dto.prioridad, tipo_producto: dto.tipo_producto } });
    });
  }
}
