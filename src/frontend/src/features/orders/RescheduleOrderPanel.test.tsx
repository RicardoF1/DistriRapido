import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { vi } from 'vitest';
import { RescheduleOrderPanel } from './RescheduleOrderPanel';
import { ordersApi } from '../../services/orders-api';
import { ApiError } from '../../services/api';
import type { OrderRead } from '../../types/orders';

// US-024 / HGR-43: formulario para reprogramar un pedido no entregado.
vi.mock('../../services/orders-api', () => ({ ordersApi: { reschedule: vi.fn() } }));
const order: OrderRead = {
  pedido_id: 'order-id', cliente_id: 'client-id', peso_kg: '2.5', volumen_m3: null, descripcion_carga: null, estado: 'NO_ENTREGADO', prioridad: 'ESTANDAR', tipo_producto: 'NO_PERECEDERO',
  creado_en: '2026-10-01T12:00:00Z', ventana_inicio: '2026-10-02T14:00:00Z', ventana_fin: '2026-10-02T16:00:00Z',
  cliente: { cliente_id: 'client-id', nombre: 'Cliente', telefono: null, email: null, direccion: 'Destino', referencia: null, latitud: '-12', longitud: '-75', estado: 'ACTIVO' },
  reprogramaciones: [], ultimo_intento_fallido: { parada_id: 'stop-id', ruta_id: 'route-id', causa_no_entrega: 'Cliente ausente', atendido_en: '2026-10-02T15:00:00Z' },
};
// 01/03/2030 a las 12:00 en Lima.
const now = () => Date.parse('2030-03-01T12:00:00-05:00');
const setup = () => {
  const onRescheduled = vi.fn(); const onUnauthorized = vi.fn();
  render(<RescheduleOrderPanel order={order} onRescheduled={onRescheduled} onUnauthorized={onUnauthorized} now={now} />);
  return { onRescheduled, onUnauthorized };
};
async function fill(fecha: string, inicio: string, fin: string, periodoFin?: 'AM' | 'PM') {
  if (fecha) await userEvent.type(screen.getByLabelText('Nueva fecha'), fecha);
  if (inicio) await userEvent.type(screen.getByLabelText('Hora de inicio'), inicio);
  if (fin) await userEvent.type(screen.getByLabelText('Hora de fin'), fin);
  if (periodoFin) await userEvent.selectOptions(screen.getByLabelText('AM/PM de fin'), periodoFin);
}
const submit = () => userEvent.click(screen.getByRole('button', { name: 'Reprogramar entrega' }));

beforeEach(() => vi.resetAllMocks());

describe('US-024 reprogramar entrega', () => {
  it('muestra la causa del último intento fallido', () => {
    setup();
    expect(screen.getByText(/Causa: Cliente ausente/)).toBeVisible();
  });

  it('escenario 1: envía la nueva ventana en America/Lima y las observaciones sin espacios', async () => {
    vi.mocked(ordersApi.reschedule).mockResolvedValue({ ...order, estado: 'PENDIENTE', ventana_inicio: '2030-03-04T19:00:00Z', ventana_fin: '2030-03-04T21:30:00Z' });
    const { onRescheduled } = setup();
    await fill('2030-03-04', '2:00', '4:30', 'PM');
    await userEvent.selectOptions(screen.getByLabelText('AM/PM de inicio'), 'PM');
    await userEvent.type(screen.getByLabelText('Observaciones (opcional)'), '  El cliente estará por la tarde  ');
    await submit();
    expect(ordersApi.reschedule).toHaveBeenCalledWith('order-id', { ventana_inicio: '2030-03-04T14:00:00-05:00', ventana_fin: '2030-03-04T16:30:00-05:00', observaciones: 'El cliente estará por la tarde' });
    expect(onRescheduled).toHaveBeenCalledWith(expect.objectContaining({ estado: 'PENDIENTE' }), expect.stringContaining('Volvió a Pendiente'));
  });

  it('escenario 2: exige fecha y horas, y no llama al servidor', async () => {
    setup();
    await submit();
    expect(screen.getByText('Selecciona la nueva fecha de entrega.')).toBeVisible();
    expect(screen.getByText('Escribe la hora de inicio (hh:mm).')).toBeVisible();
    expect(screen.getByText('Escribe la hora de fin (hh:mm).')).toBeVisible();
    expect(screen.getByLabelText('Nueva fecha')).toHaveFocus();
    expect(screen.getByLabelText('Nueva fecha')).toHaveAttribute('aria-describedby', 'reschedule-fecha-error');
    expect(ordersApi.reschedule).not.toHaveBeenCalled();
  });

  it.each([
    ['una hora de inicio fuera de atención', ['2030-03-04', '6:30', '9:00'], 'La hora de inicio está fuera de atención'],
    ['un fin anterior al inicio', ['2030-03-04', '11:00', '10:00'], 'La hora de fin debe ser posterior a la de inicio.'],
    ['una ventana que ya pasó', ['2030-02-28', '9:00', '11:00'], 'La nueva ventana debe empezar en el futuro.'],
  ])('rechaza %s', async (_case, [fecha, inicio, fin], message) => {
    setup();
    await fill(fecha, inicio, fin);
    await submit();
    expect(screen.getByText(message, { exact: false })).toBeVisible();
    expect(ordersApi.reschedule).not.toHaveBeenCalled();
  });

  it('no acepta horas imposibles al escribir', async () => {
    setup();
    await userEvent.type(screen.getByLabelText('Hora de inicio'), '13');
    expect(screen.getByText('Usa horas de 1 a 12 y minutos de 00 a 59 (hh:mm).')).toBeVisible();
  });

  it('muestra el mensaje del servidor si el pedido ya no se puede reprogramar', async () => {
    vi.mocked(ordersApi.reschedule).mockRejectedValue(new ApiError('Solo se puede reprogramar un pedido en estado No entregado.', 409));
    const { onRescheduled } = setup();
    await fill('2030-03-04', '9:00', '11:00');
    await submit();
    expect(await screen.findByRole('alert')).toHaveTextContent('Solo se puede reprogramar un pedido en estado No entregado.');
    expect(onRescheduled).not.toHaveBeenCalled();
  });

  it('cierra la sesión expirada', async () => {
    vi.mocked(ordersApi.reschedule).mockRejectedValue(new ApiError('Sesión expirada', 401));
    const { onUnauthorized } = setup();
    await fill('2030-03-04', '9:00', '11:00');
    await submit();
    expect(onUnauthorized).toHaveBeenCalled();
  });

  it('usa un mensaje genérico ante un error inesperado', async () => {
    vi.mocked(ordersApi.reschedule).mockRejectedValue(new Error('boom'));
    setup();
    await fill('2030-03-04', '9:00', '11:00');
    await submit();
    expect(await screen.findByRole('alert')).toHaveTextContent('No se pudo reprogramar el pedido.');
  });
});
