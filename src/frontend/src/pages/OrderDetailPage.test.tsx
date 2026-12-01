import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { vi } from 'vitest';
import { OrderDetailPage } from './OrderDetailPage';
import { ordersApi } from '../services/orders-api';
import { AuthContext } from '../features/auth/auth-context';

vi.mock('../services/orders-api', () => ({ ordersApi: { get: vi.fn(), updateStatus: vi.fn(), reschedule: vi.fn() } }));
const order = { pedido_id: 'order-id', cliente_id: 'client-id', peso_kg: '2.5', volumen_m3: null, descripcion_carga: null, estado: 'PENDIENTE' as const, prioridad: 'ESTANDAR', tipo_producto: 'NO_PERECEDERO', creado_en: '2026-10-01T12:00:00Z', ventana_inicio: '2026-10-02T14:00:00Z', ventana_fin: '2026-10-02T16:00:00Z', cliente: { cliente_id: 'client-id', nombre: 'Cliente', telefono: null, email: null, direccion: 'Destino', referencia: null, latitud: '-12', longitud: '-75', estado: 'ACTIVO' } };

beforeEach(() => { vi.resetAllMocks(); vi.mocked(ordersApi.get).mockResolvedValue(order); vi.mocked(ordersApi.updateStatus).mockResolvedValue({ ...order, estado: 'EN_PREPARACION' }); });
describe('US-006 detalle de pedido', () => {
  it('muestra transiciones permitidas y confirma la actualización', async () => {
    render(<AuthContext.Provider value={{ session: null, acceptSession: vi.fn(), restoring: false, restoreError: '', retryRestore: vi.fn(), logout: vi.fn() }}><MemoryRouter initialEntries={['/pedidos/order-id']}><Routes><Route path="/pedidos/:id" element={<OrderDetailPage />} /></Routes></MemoryRouter></AuthContext.Provider>);
    await screen.findByText('Pendiente');
    await userEvent.selectOptions(screen.getByLabelText('Actualizar estado'), 'EN_PREPARACION');
    await userEvent.click(screen.getByRole('button', { name: 'Actualizar estado' }));
    expect(ordersApi.updateStatus).toHaveBeenCalledWith('order-id', 'EN_PREPARACION');
    expect(await screen.findByRole('status')).toHaveTextContent('Estado actualizado correctamente.');
  });
});

describe('US-024 pedido no entregado', () => {
  const renderPage = () => render(<AuthContext.Provider value={{ session: null, acceptSession: vi.fn(), restoring: false, restoreError: '', retryRestore: vi.fn(), logout: vi.fn() }}><MemoryRouter initialEntries={['/pedidos/order-id']}><Routes><Route path="/pedidos/:id" element={<OrderDetailPage />} /></Routes></MemoryRouter></AuthContext.Provider>);
  const failed = { parada_id: 'stop-id', ruta_id: 'route-id', causa_no_entrega: 'Cliente ausente', atendido_en: '2026-10-02T15:00:00Z' };
  const reschedule = { reprogramacion_id: 'r1', intento: 1, causa_no_entrega: 'Cliente ausente', ventana_anterior_inicio: '2026-10-02T14:00:00Z', ventana_anterior_fin: '2026-10-02T16:00:00Z', ventana_nueva_inicio: '2030-03-04T15:00:00Z', ventana_nueva_fin: '2030-03-04T17:00:00Z', observaciones: 'Llamar antes', reprogramado_en: '2026-10-03T13:00:00Z', reprogramado_por: 'operador@example.test' };

  it('ofrece reprogramar, solo permite cancelar a mano y muestra el resultado', async () => {
    vi.mocked(ordersApi.get).mockResolvedValue({ ...order, estado: 'NO_ENTREGADO', ultimo_intento_fallido: failed, reprogramaciones: [] });
    vi.mocked(ordersApi.reschedule).mockResolvedValue({ ...order, estado: 'PENDIENTE', ventana_inicio: '2030-03-04T15:00:00Z', ventana_fin: '2030-03-04T17:00:00Z', ultimo_intento_fallido: failed, reprogramaciones: [reschedule] });
    renderPage();
    expect(await screen.findByRole('heading', { name: 'Reprogramar entrega' })).toBeVisible();
    expect(screen.getByText(/Causa: Cliente ausente/)).toBeVisible();
    expect(Array.from((screen.getByLabelText('Actualizar estado') as HTMLSelectElement).options).map(option => option.value)).toEqual(['', 'CANCELADO']);
    await userEvent.type(screen.getByLabelText('Nueva fecha'), '2030-03-04');
    await userEvent.type(screen.getByLabelText('Hora de inicio'), '10:00');
    await userEvent.type(screen.getByLabelText('Hora de fin'), '11:30');
    await userEvent.click(screen.getByRole('button', { name: 'Reprogramar entrega' }));
    expect(ordersApi.reschedule).toHaveBeenCalledWith('order-id', { ventana_inicio: '2030-03-04T10:00:00-05:00', ventana_fin: '2030-03-04T11:30:00-05:00' });
    expect(await screen.findByRole('status')).toHaveTextContent('Volvió a Pendiente');
    expect(screen.queryByRole('heading', { name: 'Reprogramar entrega' })).not.toBeInTheDocument();
    const history = screen.getByRole('region', { name: 'Reprogramaciones' });
    expect(history).toHaveTextContent('Intento 1');
    expect(history).toHaveTextContent('por operador@example.test');
    expect(history).toHaveTextContent('Observaciones: Llamar antes');
  });

  it('no muestra el formulario en un pedido que no está no entregado', async () => {
    renderPage();
    await screen.findByText('Pendiente');
    expect(screen.queryByRole('heading', { name: 'Reprogramar entrega' })).not.toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Reprogramaciones' })).not.toBeInTheDocument();
  });
});
