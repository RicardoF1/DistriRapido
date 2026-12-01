import 'reflect-metadata';
import { randomBytes, randomUUID } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaClient } from '@prisma/client';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/common/configure-app';
import { CoverageService } from '../src/coverage/coverage.service';
import { UsersService } from '../src/users/users.service';
import { ROLE_NAMES } from '../src/roles/roles';
import { synthetic, syntheticPackage } from './synthetic-coverage';

class IntegrationCoverageService extends CoverageService {
  override onModuleInit() { this.load(syntheticPackage(), synthetic.release); }
}

// US-024 / HGR-43: reprogramar pedidos no entregados, HTTP + PostgreSQL aislado.
// Ventanas propias (marzo de 2033) para no cruzarse con los datos de otras suites.
describe('US-024 reprogramar pedidos HTTP + PostgreSQL aislado', () => {
  const origin = 'http://localhost:5173';
  let app: INestApplication; let prisma: PrismaClient;
  const password = randomBytes(24).toString('hex');
  const users: string[] = []; const emails: Record<string, string> = {}; const agents: Partial<Record<string, request.Agent>> = {};
  const orders: string[] = []; const routes: string[] = []; const alternatives: string[] = [];
  let vehicle = ''; let client = ''; let plan = ''; let execution = ''; let driver = '';
  let ip = 1;
  const as = (role: string) => {
    const agent = agents[role]!; const forwarded = () => `198.51.100.${ip++ % 250 + 1}`;
    return {
      get: (path: string) => agent.get(path).set('X-Forwarded-For', forwarded()),
      patch: (path: string, body: object) => agent.patch(path).set('Origin', origin).set('X-Forwarded-For', forwarded()).send(body),
    };
  };
  const admin = () => as(ROLE_NAMES.administrator); const operator = () => as(ROLE_NAMES.operator);
  const newWindow = { ventana_inicio: '2033-03-08T09:00:00-05:00', ventana_fin: '2033-03-08T11:30:00-05:00' };
  const oldWindow = { ventana_inicio: new Date('2033-03-01T14:00:00Z'), ventana_fin: new Date('2033-03-01T17:00:00Z') };

  async function order(estado: string) {
    const created = await prisma.pedido.create({ data: { cliente_id: client, peso_kg: 2, ...oldWindow, prioridad: 'ESTANDAR', tipo_producto: 'NO_PERECEDERO', estado } });
    orders.push(created.pedido_id);
    return created.pedido_id;
  }

  /** Ruta con una parada por pedido; cada parada con su resultado de entrega. */
  async function route(estado: string, stops: [string, 'ENTREGADA' | 'NO_ENTREGADA' | 'PENDIENTE'][]) {
    const alternative = await prisma.alternativaRuta.create({ data: { ejecucion_id: execution, numero: alternatives.length + 1 } });
    alternatives.push(alternative.alternativa_id);
    const end = new Date('2033-03-01T16:00:00Z');
    const created = await prisma.ruta.create({
      data: {
        alternativa_id: alternative.alternativa_id, estado, conductor_id: driver, asignado_en: end, iniciado_en: end, finalizado_en: estado === 'COMPLETADA' ? end : null,
        versiones: { create: { numero: 1, vehiculo_id: vehicle, distancia_m: 1000, duracion_s: 120, resultado: {}, input_hash: 'c'.repeat(64), paradas: { create: stops.map(([pedido_id, state], position) => ({
          pedido_id, secuencia: position + 1, datos: { direccion: `Parada US-024 ${position + 1}` }, estado_entrega: state,
          causa_no_entrega: state === 'NO_ENTREGADA' ? 'Cliente ausente' : null, atendido_en: state === 'PENDIENTE' ? null : end,
        })) } } },
      },
      include: { versiones: { include: { paradas: { orderBy: { secuencia: 'asc' } } } } },
    });
    routes.push(created.ruta_id);
    return created;
  }

  beforeAll(async () => {
    const url = process.env.TEST_DATABASE_URL;
    if (!url || (!new URL(url).pathname.endsWith('_test') && !/^distrirapido_[a-z0-9_]+_test$/.test(new URL(url).searchParams.get('schema') ?? ''))) throw new Error('Requiere base o esquema aislado de pruebas.');
    process.env.DATABASE_URL = url; process.env.JWT_SECRET = randomBytes(48).toString('hex');
    prisma = new PrismaClient();
    const module = await Test.createTestingModule({ imports: [AppModule] }).overrideProvider(CoverageService).useClass(IntegrationCoverageService).compile();
    app = module.createNestApplication();
    app.getHttpAdapter().getInstance().set('trust proxy', 'loopback');
    configureApp(app, origin); await app.init();
    for (const nombre of Object.values(ROLE_NAMES)) {
      const role = await prisma.rol.upsert({ where: { nombre }, update: {}, create: { nombre, descripcion: 'Prueba aislada' } });
      const account = await app.get(UsersService).create({ email: `us024-${randomBytes(10).toString('hex')}@example.test`, password, rol_id: role.rol_id, estado: 'ACTIVO' });
      users.push(account.usuario_id); emails[nombre] = account.email;
      const agent = request.agent(app.getHttpServer());
      await agent.post('/auth/login').set('X-Forwarded-For', `198.51.100.${ip++}`).send({ email: account.email, password }).expect(200);
      agents[nombre] = agent;
    }
    driver = (await prisma.conductor.create({ data: { nombre_completo: `Conductor US-024 ${randomBytes(3).toString('hex')}`, dni: randomBytes(8).toString('hex'), licencia_categoria: 'PRUEBA', telefono: 'SIN-DATO-REAL' } })).conductor_id;
    vehicle = (await prisma.vehiculo.create({ data: { placa: `RP${randomBytes(4).toString('hex')}`.toUpperCase().slice(0, 15), tipo: 'PRUEBA', capacidad_carga_kg: 100, consumo_km_l: 10, factor_emision_kg_co2_km: 0.2, anio_fabricacion: 2020 } })).vehiculo_id;
    client = (await prisma.cliente.create({ data: { nombre: 'Cliente sintético US-024', direccion: 'Sin dirección real', latitud: 2, longitud: 2 } })).cliente_id;
    const planning = await prisma.planificacion.create({
      data: { creado_por: users[0], etiqueta: 'Plan sintético US-024', versiones: { create: { numero: 1, snapshot: {}, input_hash: 'a'.repeat(64), ejecuciones: { create: { actor_id: users[0], idempotency_key: randomUUID(), request_hash: 'b'.repeat(64), estado: 'COMPLETADA', owner_token: randomUUID(), vence_en: new Date(Date.now() + 60000) } } } } },
      include: { versiones: { include: { ejecuciones: true } } },
    });
    plan = planning.planificacion_id; execution = planning.versiones[0].ejecuciones[0].ejecucion_id;
  });

  afterAll(async () => {
    if (app) await app.close();
    if (!prisma) return;
    await prisma.reprogramacionPedido.deleteMany({ where: { pedido_id: { in: orders } } });
    await prisma.paradaRuta.deleteMany({ where: { ruta_version: { ruta_id: { in: routes } } } });
    await prisma.rutaVersion.deleteMany({ where: { ruta_id: { in: routes } } });
    await prisma.ruta.deleteMany({ where: { ruta_id: { in: routes } } });
    await prisma.alternativaRuta.deleteMany({ where: { alternativa_id: { in: alternatives } } });
    if (plan) {
      await prisma.ejecucionCalculo.deleteMany({ where: { version: { planificacion_id: plan } } });
      await prisma.planificacionVersion.deleteMany({ where: { planificacion_id: plan } });
      await prisma.planificacion.delete({ where: { planificacion_id: plan } });
    }
    await prisma.pedido.deleteMany({ where: { pedido_id: { in: orders } } });
    if (client) await prisma.cliente.delete({ where: { cliente_id: client } });
    if (vehicle) await prisma.vehiculo.delete({ where: { vehiculo_id: vehicle } });
    if (driver) await prisma.conductor.delete({ where: { conductor_id: driver } });
    await prisma.usuario.deleteMany({ where: { usuario_id: { in: users } } });
    await prisma.$disconnect();
  });

  it('escenario 1: reprograma, guarda el intento y el pedido vuelve a ser candidato de planificación', async () => {
    const id = await order('NO_ENTREGADO');
    const failed = await route('COMPLETADA', [[id, 'NO_ENTREGADA']]);
    const stop = failed.versiones[0].paradas[0];

    const before = (await operator().get(`/orders/${id}`).expect(200)).body;
    expect(before).toMatchObject({ estado: 'NO_ENTREGADO', reprogramaciones: [], ultimo_intento_fallido: { parada_id: stop.parada_id, ruta_id: failed.ruta_id, causa_no_entrega: 'Cliente ausente' } });

    const response = await operator().patch(`/orders/${id}/reschedule`, { ...newWindow, observaciones: 'Cliente pide la mañana' }).expect(200);
    expect(response.headers['cache-control']).toBe('no-store');
    expect(response.body).toMatchObject({
      estado: 'PENDIENTE', ventana_inicio: '2033-03-08T14:00:00.000Z', ventana_fin: '2033-03-08T16:30:00.000Z',
      reprogramaciones: [{
        intento: 1, causa_no_entrega: 'Cliente ausente', observaciones: 'Cliente pide la mañana', reprogramado_por: emails[ROLE_NAMES.operator],
        ventana_anterior_inicio: '2033-03-01T14:00:00.000Z', ventana_anterior_fin: '2033-03-01T17:00:00.000Z',
        ventana_nueva_inicio: '2033-03-08T14:00:00.000Z', ventana_nueva_fin: '2033-03-08T16:30:00.000Z',
      }],
    });
    expect(await prisma.reprogramacionPedido.count({ where: { pedido_id: id, parada_id: stop.parada_id } })).toBe(1);

    const candidates = (await admin().get('/planning/candidates?inicio=2033-03-08T13:00:00.000Z&fin=2033-03-08T23:00:00.000Z&pageSize=100').expect(200)).body;
    expect(candidates.items.map((item: { pedido_id: string }) => item.pedido_id)).toContain(id);

    const history = (await admin().get(`/operations/history/${failed.ruta_id}`).expect(200)).body;
    expect(history.paradas[0].reprogramacion).toMatchObject({ intento: 1, ventana_nueva_inicio: '2033-03-08T14:00:00.000Z', reprogramado_por: emails[ROLE_NAMES.operator] });

    // Ya no está NO_ENTREGADO: una segunda reprogramación se rechaza sin duplicar el intento.
    await operator().patch(`/orders/${id}/reschedule`, newWindow).expect(409);
    expect(await prisma.reprogramacionPedido.count({ where: { pedido_id: id } })).toBe(1);
  });

  it('numera los intentos de un pedido que falla varias veces', async () => {
    const id = await order('NO_ENTREGADO');
    await route('COMPLETADA', [[id, 'NO_ENTREGADA']]);
    await admin().patch(`/orders/${id}/reschedule`, newWindow).expect(200);
    await prisma.pedido.update({ where: { pedido_id: id }, data: { estado: 'NO_ENTREGADO' } });
    await route('COMPLETADA', [[id, 'NO_ENTREGADA']]);
    const second = (await admin().patch(`/orders/${id}/reschedule`, { ventana_inicio: '2033-03-09T15:00:00-05:00', ventana_fin: '2033-03-09T17:00:00-05:00' }).expect(200)).body;
    expect(second.reprogramaciones.map((item: { intento: number }) => item.intento)).toEqual([1, 2]);
    expect(second.reprogramaciones[1].ventana_anterior_inicio).toBe('2033-03-08T14:00:00.000Z');
  });

  it('escenario 2: rechaza ventanas inválidas y pedidos que no corresponden, sin cambiar nada', async () => {
    const id = await order('NO_ENTREGADO');
    await route('COMPLETADA', [[id, 'NO_ENTREGADA']]);
    const past = (await operator().patch(`/orders/${id}/reschedule`, { ventana_inicio: '2020-01-06T10:00:00-05:00', ventana_fin: '2020-01-06T12:00:00-05:00' }).expect(400)).body;
    expect(past.message).toBe('La nueva ventana de entrega debe empezar en el futuro.');
    await operator().patch(`/orders/${id}/reschedule`, { ventana_inicio: '2033-03-08T21:00:00-05:00', ventana_fin: '2033-03-08T22:00:00-05:00' }).expect(400);
    await operator().patch(`/orders/${id}/reschedule`, { ventana_inicio: '2033-03-08T11:00:00-05:00', ventana_fin: '2033-03-08T10:00:00-05:00' }).expect(400);
    await operator().patch(`/orders/${id}/reschedule`, { ventana_inicio: '2033-03-08 09:00', ventana_fin: '2033-03-08 11:00' }).expect(400);
    await operator().patch(`/orders/${id}/reschedule`, { ...newWindow, extra: 1 }).expect(400);
    expect(await prisma.pedido.findUniqueOrThrow({ where: { pedido_id: id } })).toMatchObject({ estado: 'NO_ENTREGADO', ventana_inicio: oldWindow.ventana_inicio });

    const pending = await order('PENDIENTE');
    expect((await operator().patch(`/orders/${pending}/reschedule`, newWindow).expect(409)).body.message).toBe('Solo se puede reprogramar un pedido en estado No entregado.');
    const withoutAttempt = await order('NO_ENTREGADO');
    await operator().patch(`/orders/${withoutAttempt}/reschedule`, newWindow).expect(409);
    await operator().patch(`/orders/${randomUUID()}/reschedule`, newWindow).expect(404);
    await operator().patch('/orders/no-es-uuid/reschedule', newWindow).expect(400);
    expect(await prisma.reprogramacionPedido.count({ where: { pedido_id: { in: [id, pending, withoutAttempt] } } })).toBe(0);
  });

  it('solo Administrador y Operador / Técnico reprograman; exige sesión y origen permitido', async () => {
    const id = await order('NO_ENTREGADO');
    await route('COMPLETADA', [[id, 'NO_ENTREGADA']]);
    await as(ROLE_NAMES.driver).patch(`/orders/${id}/reschedule`, newWindow).expect(403);
    await as(ROLE_NAMES.auditor).patch(`/orders/${id}/reschedule`, newWindow).expect(403);
    await request(app.getHttpServer()).patch(`/orders/${id}/reschedule`).set('Origin', origin).send(newWindow).expect(401);
    await agents[ROLE_NAMES.administrator]!.patch(`/orders/${id}/reschedule`).set('Origin', 'http://other.example').send(newWindow).expect(403);
    expect((await prisma.pedido.findUniqueOrThrow({ where: { pedido_id: id } })).estado).toBe('NO_ENTREGADO');
  });

  it('un pedido no entregado se filtra en el listado y a mano solo se puede cancelar', async () => {
    const id = await order('NO_ENTREGADO');
    const listed = (await operator().get('/orders?estado=NO_ENTREGADO&pageSize=100').expect(200)).body;
    expect(listed.items.map((item: { pedido_id: string }) => item.pedido_id)).toContain(id);
    expect(listed.items.every((item: { estado: string }) => item.estado === 'NO_ENTREGADO')).toBe(true);
    await operator().patch(`/orders/${id}/status`, { estado: 'PENDIENTE' }).expect(409);
    await operator().patch(`/orders/${id}/status`, { estado: 'CANCELADO' }).expect(200);
  });

  it('la migración pasa a NO_ENTREGADO los pedidos que ya habían fallado y no están en otra ruta activa', async () => {
    const failedBefore = await order('EN_RUTA');
    await route('COMPLETADA', [[failedBefore, 'NO_ENTREGADA']]);
    const replanned = await order('EN_RUTA');
    await route('COMPLETADA', [[replanned, 'NO_ENTREGADA']]);
    await route('ASIGNADA', [[replanned, 'PENDIENTE']]);
    const delivered = await order('ENTREGADO');
    await route('COMPLETADA', [[delivered, 'NO_ENTREGADA']]);

    const sql = readFileSync(join(__dirname, '../prisma/migrations/202612010001_us024_reprogramar_pedidos/migration.sql'), 'utf8');
    const backfill = sql.slice(sql.indexOf('UPDATE "pedidos"'));
    await prisma.$executeRawUnsafe(backfill);

    const states = await prisma.pedido.findMany({ where: { pedido_id: { in: [failedBefore, replanned, delivered] } }, select: { pedido_id: true, estado: true } });
    const state = (id: string) => states.find(item => item.pedido_id === id)?.estado;
    expect(state(failedBefore)).toBe('NO_ENTREGADO');
    expect(state(replanned)).toBe('EN_RUTA');
    expect(state(delivered)).toBe('ENTREGADO');
  });
});
