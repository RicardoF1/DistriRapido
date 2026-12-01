import { test, expect, type Page, type Route } from '@playwright/test';
// US-024 / HGR-43: reprogramar un pedido no entregado, con la API simulada (page.route).
// Datos totalmente sintéticos; no se escriben registros reales.
const orderId = '00000000-0000-4000-8000-000000000241';
const failed = { parada_id: '00000000-0000-4000-8000-000000000242', ruta_id: '00000000-0000-4000-8000-000000000243', causa_no_entrega: 'Cliente ausente', atendido_en: '2030-01-02T15:00:00Z' };
const undelivered = {
  pedido_id: orderId, cliente_id: orderId, peso_kg: '2.5', volumen_m3: '0.4', descripcion_carga: 'Caja sintética', estado: 'NO_ENTREGADO', prioridad: 'ESTANDAR', tipo_producto: 'NO_PERECEDERO',
  creado_en: '2030-01-01T12:00:00Z', ventana_inicio: '2030-01-02T14:00:00Z', ventana_fin: '2030-01-02T16:00:00Z',
  cliente: { cliente_id: orderId, nombre: 'Cliente sintético', telefono: null, email: null, direccion: 'Destino sintético', referencia: null, latitud: '-12.067', longitud: '-75.209', estado: 'ACTIVO' },
  reprogramaciones: [], ultimo_intento_fallido: failed,
};

interface Call { method: string; path: string; body: unknown }
async function mockApi(page: Page, origin: string, options: { conflict?: boolean } = {}) {
  const headers = { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Credentials': 'true', 'Access-Control-Allow-Methods': 'GET,POST,PATCH', 'Access-Control-Allow-Headers': 'Content-Type' };
  const calls: Call[] = [];
  let order: object = undelivered;
  const json = (r: Route, body: unknown, status = 200) => r.fulfill({ status, headers, json: body });
  await page.route('https://tile.openstreetmap.org/**', r => r.abort());
  await page.route('http://localhost:3000/**', async r => {
    const request = r.request(); const path = new URL(request.url()).pathname;
    if (request.method() === 'OPTIONS') return r.fulfill({ status: 204, headers });
    calls.push({ method: request.method(), path, body: request.postData() ? request.postDataJSON() : null });
    if (path === '/auth/me') return json(r, { usuario_id: orderId, email: 'operador@example.test', rol: { nombre: 'Operador / Técnico' }, expiresAt: Date.now() + 900000 });
    if (path === `/orders/${orderId}`) return json(r, order);
    if (path === `/orders/${orderId}/reschedule`) {
      if (options.conflict) return json(r, { statusCode: 409, message: 'Solo se puede reprogramar un pedido en estado No entregado.' }, 409);
      const body = request.postDataJSON() as { ventana_inicio: string; ventana_fin: string; observaciones?: string };
      const start = new Date(body.ventana_inicio).toISOString(); const end = new Date(body.ventana_fin).toISOString();
      order = { ...undelivered, estado: 'PENDIENTE', ventana_inicio: start, ventana_fin: end, reprogramaciones: [{
        reprogramacion_id: 'r1', intento: 1, causa_no_entrega: failed.causa_no_entrega, ventana_anterior_inicio: undelivered.ventana_inicio, ventana_anterior_fin: undelivered.ventana_fin,
        ventana_nueva_inicio: start, ventana_nueva_fin: end, observaciones: body.observaciones ?? null, reprogramado_en: '2030-01-03T13:00:00Z', reprogramado_por: 'operador@example.test',
      }] };
      return json(r, order);
    }
    return r.abort();
  });
  return calls;
}
const origin = (baseURL: string | undefined) => new URL(baseURL!).origin;
async function fill(page: Page, fecha: string, inicio: string, fin: string) {
  await page.getByLabel('Nueva fecha').fill(fecha);
  await page.getByLabel('Hora de inicio').fill(inicio);
  await page.getByLabel('Hora de fin').fill(fin);
}

test.describe('US-024 reprogramar pedidos no entregados', () => {
  test('reprograma un pedido no entregado y vuelve a Pendiente con su historial', async ({ page, baseURL }) => {
    const calls = await mockApi(page, origin(baseURL));
    await page.goto(`/pedidos/${orderId}`);
    const panel = page.getByRole('region', { name: 'Reprogramar entrega' });
    await expect(panel).toBeVisible();
    await expect(panel.getByText(/Causa: Cliente ausente/)).toBeVisible();
    await expect(page.getByLabel('Actualizar estado').locator('option')).toHaveText(['Selecciona un estado', 'Cancelado']);
    await fill(page, '2031-03-04', '2:00', '4:30');
    await page.getByLabel('AM/PM de inicio').selectOption('PM');
    await page.getByLabel('AM/PM de fin').selectOption('PM');
    await page.getByLabel('Observaciones (opcional)').fill('El cliente estará por la tarde');
    await panel.getByRole('button', { name: 'Reprogramar entrega' }).click();
    await expect(page.getByRole('status')).toContainText('Volvió a Pendiente');
    await expect(panel).toBeHidden();
    const history = page.getByRole('region', { name: 'Reprogramaciones' });
    await expect(history).toContainText('Intento 1');
    await expect(history).toContainText('Causa de no entrega: Cliente ausente');
    await expect(history).toContainText('Observaciones: El cliente estará por la tarde');
    const reschedule = calls.find(call => call.path.endsWith('/reschedule'));
    expect(reschedule).toMatchObject({ method: 'PATCH', body: { ventana_inicio: '2031-03-04T14:00:00-05:00', ventana_fin: '2031-03-04T16:30:00-05:00', observaciones: 'El cliente estará por la tarde' } });
  });

  test('valida la ventana sin llamar al servidor', async ({ page, baseURL }) => {
    const calls = await mockApi(page, origin(baseURL));
    await page.goto(`/pedidos/${orderId}`);
    await fill(page, '2031-03-04', '9:00', '8:00');
    await page.getByRole('button', { name: 'Reprogramar entrega' }).click();
    await expect(page.getByText('La hora de fin debe ser posterior a la de inicio.')).toBeVisible();
    await page.getByLabel('Hora de fin').fill('9:30');
    await page.getByLabel('Hora de inicio').fill('6:00');
    await page.getByRole('button', { name: 'Reprogramar entrega' }).click();
    await expect(page.getByText(/La hora de inicio está fuera de atención/)).toBeVisible();
    await expect(page.getByLabel('Hora de inicio')).toBeFocused();
    expect(calls.some(call => call.path.endsWith('/reschedule'))).toBe(false);
  });

  test('muestra el motivo cuando el servidor rechaza la reprogramación', async ({ page, baseURL }) => {
    await mockApi(page, origin(baseURL), { conflict: true });
    await page.goto(`/pedidos/${orderId}`);
    await fill(page, '2031-03-04', '9:00', '11:00');
    await page.getByRole('button', { name: 'Reprogramar entrega' }).click();
    await expect(page.getByRole('alert')).toContainText('Solo se puede reprogramar un pedido en estado No entregado.');
  });

  test('en un celular (390 px) el formulario no desborda la pantalla', async ({ page, baseURL }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await mockApi(page, origin(baseURL));
    await page.goto(`/pedidos/${orderId}`);
    await expect(page.getByRole('region', { name: 'Reprogramar entrega' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
});
