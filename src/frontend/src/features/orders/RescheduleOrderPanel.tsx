import { useRef, useState, type FormEvent } from 'react';
import { ApiError } from '../../services/api';
import { ordersApi } from '../../services/orders-api';
import { ErrorMessage } from '../../components/ui/ErrorMessage';
import { LoadingButton } from '../../components/ui/LoadingButton';
import type { OrderRead } from '../../types/orders';
import { formatOrderDate } from './order-display';
import { is12HourDraft, isStoreHour, to24Hour } from './store-hours';

type Field = 'fecha' | 'hora_inicio' | 'hora_fin' | 'observaciones';
const initial = { fecha: '', hora_inicio: '', periodo_inicio: 'AM', hora_fin: '', periodo_fin: 'AM', observaciones: '' };

interface Props { order: OrderRead; onRescheduled: (order: OrderRead, message: string) => void; onUnauthorized: () => void; now?: () => number }

/**
 * US-024 / HGR-43: reprogramar un pedido NO_ENTREGADO con una nueva ventana de entrega.
 * La ventana se elige en America/Lima, dentro del horario de atención, y debe empezar en el futuro.
 * Al guardar, el pedido vuelve a Pendiente y aparece de nuevo en «Preparar recorrido».
 */
export function RescheduleOrderPanel({ order, onRescheduled, onUnauthorized, now = Date.now }: Props) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [error, setError] = useState(''); const [saving, setSaving] = useState(false);
  const submitting = useRef(false);
  const failed = order.ultimo_intento_fallido;

  const change = (field: keyof typeof initial, value: string) => {
    setValues(current => ({ ...current, [field]: value })); setError('');
    setErrors(current => { const next = { ...current }; delete next[field as Field]; if (field.startsWith('periodo')) { delete next.hora_inicio; delete next.hora_fin; } return next; });
  };
  const changeTime = (field: 'hora_inicio' | 'hora_fin', value: string) => {
    if (!is12HourDraft(value)) { setErrors(current => ({ ...current, [field]: 'Usa horas de 1 a 12 y minutos de 00 a 59 (hh:mm).' })); return; }
    change(field, value);
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (submitting.current) return;
    const next: Partial<Record<Field, string>> = {};
    const start = to24Hour(values.hora_inicio, values.periodo_inicio); const end = to24Hour(values.hora_fin, values.periodo_fin);
    const parsed = new Date(`${values.fecha}T00:00:00Z`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.fecha) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== values.fecha) next.fecha = 'Selecciona la nueva fecha de entrega.';
    if (!start) next.hora_inicio = 'Escribe la hora de inicio (hh:mm).';
    else if (!isStoreHour(start, 'inicio')) next.hora_inicio = 'La hora de inicio está fuera de atención: 7:00 AM–1:00 PM y 2:00 PM–8:00 PM.';
    if (!end) next.hora_fin = 'Escribe la hora de fin (hh:mm).';
    else if (!isStoreHour(end, 'fin')) next.hora_fin = 'La hora de fin está fuera de atención: 7:00 AM–1:00 PM y 2:00 PM–8:00 PM.';
    // America/Lima es UTC−05:00 todo el año: se conserva la hora elegida sin depender de la zona del navegador.
    const ventana_inicio = `${values.fecha}T${start}:00-05:00`; const ventana_fin = `${values.fecha}T${end}:00-05:00`;
    if (!next.fecha && !next.hora_inicio && !next.hora_fin) {
      if (Date.parse(ventana_fin) <= Date.parse(ventana_inicio)) next.hora_fin = 'La hora de fin debe ser posterior a la de inicio.';
      else if (Date.parse(ventana_inicio) <= now()) next.fecha = 'La nueva ventana debe empezar en el futuro.';
    }
    if (values.observaciones.trim().length > 500) next.observaciones = 'Las observaciones admiten como máximo 500 caracteres.';
    setErrors(next); setError('');
    const first = (['fecha', 'hora_inicio', 'hora_fin', 'observaciones'] as Field[]).find(field => next[field]);
    if (first) { document.getElementById(`reschedule-${first}`)?.focus(); return; }

    submitting.current = true; setSaving(true);
    try {
      const updated = await ordersApi.reschedule(order.pedido_id, { ventana_inicio, ventana_fin, ...(values.observaciones.trim() ? { observaciones: values.observaciones.trim() } : {}) });
      setValues(initial);
      onRescheduled(updated, `Pedido reprogramado para el ${formatOrderDate(updated.ventana_inicio)}. Volvió a Pendiente y ya aparece en «Preparar recorrido».`);
    } catch (cause: unknown) {
      if (cause instanceof ApiError && cause.status === 401) onUnauthorized();
      else setError(cause instanceof ApiError ? cause.message : 'No se pudo reprogramar el pedido.');
    } finally { submitting.current = false; setSaving(false); }
  }

  const fieldError = (field: Field) => errors[field] ? <p className="field-error" id={`reschedule-${field}-error`}>{errors[field]}</p> : null;
  const described = (field: Field, extra = '') => [extra, errors[field] ? `reschedule-${field}-error` : ''].filter(Boolean).join(' ') || undefined;
  const timeField = (edge: 'inicio' | 'fin') => {
    const field = `hora_${edge}` as const;
    return <div className="form-field"><label htmlFor={`reschedule-${field}`}>Hora de {edge}</label><div className="delivery-time-entry">
      <div className="delivery-input"><input id={`reschedule-${field}`} type="text" placeholder="hh:mm" maxLength={5} autoComplete="off" value={values[field]} aria-invalid={Boolean(errors[field])} aria-describedby={described(field, 'reschedule-hours-help')} onChange={event => changeTime(field, event.target.value)} /><span className="delivery-clock" aria-hidden="true">◷</span></div>
      <select aria-label={`AM/PM de ${edge}`} value={values[`periodo_${edge}`]} onChange={event => change(`periodo_${edge}`, event.target.value)}><option value="AM">AM</option><option value="PM">PM</option></select>
    </div>{fieldError(field)}</div>;
  };

  return <section className="order-detail-section reschedule-panel" aria-labelledby="reschedule-title">
    <h2 id="reschedule-title">Reprogramar entrega</h2>
    {failed ? <p>Último intento: <strong>no entregado</strong>{failed.atendido_en ? ` el ${formatOrderDate(failed.atendido_en)}` : ''}. Causa: {failed.causa_no_entrega}</p> : <p>La entrega de este pedido no se completó.</p>}
    <p id="reschedule-hours-help" className="delivery-hours-note">Elige una nueva ventana futura, en America/Lima. <strong>Atención: 7:00 AM–1:00 PM y 2:00 PM–8:00 PM.</strong> Al guardar, el pedido vuelve a Pendiente para planificarlo otra vez.</p>
    <form className="reschedule-form" onSubmit={submit} noValidate><fieldset disabled={saving}><legend className="sr-only">Nueva ventana de entrega</legend>
      <div className="form-field"><label htmlFor="reschedule-fecha">Nueva fecha</label><input id="reschedule-fecha" type="date" value={values.fecha} aria-invalid={Boolean(errors.fecha)} aria-describedby={described('fecha')} onChange={event => change('fecha', event.target.value)} />{fieldError('fecha')}</div>
      {timeField('inicio')}{timeField('fin')}
      <div className="form-field"><label htmlFor="reschedule-observaciones">Observaciones (opcional)</label><textarea id="reschedule-observaciones" maxLength={500} rows={2} placeholder="Ejemplo: el cliente pidió la entrega por la mañana." value={values.observaciones} aria-invalid={Boolean(errors.observaciones)} aria-describedby={described('observaciones')} onChange={event => change('observaciones', event.target.value)} />{fieldError('observaciones')}</div>
    </fieldset>
    {error && <ErrorMessage message={error} />}
    <LoadingButton type="submit" loading={saving} loadingLabel="Reprogramando…">Reprogramar entrega</LoadingButton></form>
  </section>;
}
