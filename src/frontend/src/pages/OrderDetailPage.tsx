import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ordersApi } from '../services/orders-api';
import { ApiError } from '../services/api';
import { useAuth } from '../hooks/useAuth';
import { ErrorMessage } from '../components/ui/ErrorMessage';
import { ORDER_STATES, type OrderRead } from '../types/orders';
import { formatOrderDate, orderLabel } from '../features/orders/order-display';
import { RescheduleOrderPanel } from '../features/orders/RescheduleOrderPanel';
const ORDER_TRANSITIONS: Record<string, string[]> = { PENDIENTE: ['EN_PREPARACION', 'CANCELADO'], EN_PREPARACION: ['EN_RUTA', 'CANCELADO'], EN_RUTA: ['ENTREGADO', 'CANCELADO'], ENTREGADO: [], NO_ENTREGADO: ['CANCELADO'], CANCELADO: [] };
export function OrderDetailPage() {
  const { id = '' } = useParams(); const { acceptSession } = useAuth();
  const [order, setOrder] = useState<OrderRead | null>(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(''); const [attempt, setAttempt] = useState(0); const [nextState, setNextState] = useState(''); const [saving, setSaving] = useState(false); const [message, setMessage] = useState('');
  useEffect(() => {
    const controller = new AbortController(); setLoading(true); setError('');
    ordersApi.get(id, controller.signal).then(data => { if (!controller.signal.aborted) setOrder(data); }).catch((cause: unknown) => {
      if (controller.signal.aborted) return;
      if (cause instanceof ApiError && cause.status === 401) acceptSession(null);
      else setError(cause instanceof ApiError && cause.status === 404 ? 'Pedido no encontrado.' : cause instanceof ApiError && cause.status === 403 ? 'No tienes permisos para consultar pedidos.' : 'No se pudo consultar el pedido. Inténtalo de nuevo.');
    }).finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [id, attempt, acceptSession]);
  const updateStatus = async () => {
    if (!order || !nextState) return;
    setSaving(true); setError(''); setMessage('');
    try { setOrder(await ordersApi.updateStatus(order.pedido_id, nextState)); setNextState(''); setMessage('Estado actualizado correctamente.'); }
    catch (cause: unknown) { setError(cause instanceof ApiError && cause.status === 409 ? 'La transición de estado no está permitida.' : cause instanceof ApiError && cause.status === 403 ? 'No tienes permisos para actualizar pedidos.' : 'No se pudo actualizar el estado.'); }
    finally { setSaving(false); }
  };
  const section = (title: string, entries: [string, string][]) => <section className="order-detail-section"><h2>{title}</h2><dl>{entries.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>;
  return <section className="users-panel"><div className="page-heading"><h1>Detalle del pedido</h1><Link className="button button-secondary" to="/pedidos">Volver a pedidos</Link></div>
    {loading ? <p role="status">Cargando detalle…</p> : error ? <><ErrorMessage message={error} /><button className="button button-secondary" onClick={() => setAttempt(current => current + 1)}>Reintentar</button></> : order && <div className="order-detail-grid">
      {message && <p role="status">{message}</p>}{section('Pedido', [['ID', order.pedido_id], ['Estado', orderLabel(order.estado)], ['Creado en', formatOrderDate(order.creado_en)]])}
      {ORDER_TRANSITIONS[order.estado]?.length > 0 && <div className="form-field"><label htmlFor="order-status">Actualizar estado</label><select id="order-status" value={nextState} onChange={event => setNextState(event.target.value)}><option value="">Selecciona un estado</option>{ORDER_STATES.filter(state => ORDER_TRANSITIONS[order.estado].includes(state)).map(state => <option key={state} value={state}>{orderLabel(state)}</option>)}</select><button className="button button-primary" type="button" disabled={!nextState || saving} onClick={updateStatus}>{saving ? 'Guardando…' : 'Actualizar estado'}</button></div>}
      {section('Cliente', [['Nombre', order.cliente.nombre], ['Teléfono', order.cliente.telefono || 'No informado'], ['Correo', order.cliente.email || 'No informado']])}
      {section('Ubicación de entrega', [['Dirección', order.cliente.direccion], ['Referencia', order.cliente.referencia || 'No informada']])}
      {section('Carga', [['Descripción', order.descripcion_carga || 'No informada'], ['Peso', `${order.peso_kg} kg`], ['Volumen', order.volumen_m3 === null ? 'No informado' : `${order.volumen_m3} m³`], ['Tipo de producto', orderLabel(order.tipo_producto)]])}
      {section('Entrega', [['Inicio de ventana', formatOrderDate(order.ventana_inicio)], ['Fin de ventana', formatOrderDate(order.ventana_fin)], ['Prioridad', orderLabel(order.prioridad)], ['Zona horaria', 'America/Lima (UTC−05:00)']])}
      {order.estado === 'NO_ENTREGADO' && <RescheduleOrderPanel order={order} onUnauthorized={() => acceptSession(null)} onRescheduled={(updated, text) => { setOrder(updated); setNextState(''); setError(''); setMessage(text); }} />}
      {(order.reprogramaciones?.length ?? 0) > 0 && <section className="order-detail-section" aria-labelledby="reschedules-title"><h2 id="reschedules-title">Reprogramaciones</h2><ol className="reschedule-history">{order.reprogramaciones!.map(item => <li key={item.reprogramacion_id}>
        <p><strong>Intento {item.intento}</strong> · reprogramado el {formatOrderDate(item.reprogramado_en)}{item.reprogramado_por ? ` por ${item.reprogramado_por}` : ''}</p>
        <p>Causa de no entrega: {item.causa_no_entrega}</p>
        <p>Ventana anterior: {formatOrderDate(item.ventana_anterior_inicio)} → {formatOrderDate(item.ventana_anterior_fin)}</p>
        <p>Nueva ventana: {formatOrderDate(item.ventana_nueva_inicio)} → {formatOrderDate(item.ventana_nueva_fin)}</p>
        {item.observaciones && <p>Observaciones: {item.observaciones}</p>}
      </li>)}</ol></section>}
    </div>}
  </section>;
}
