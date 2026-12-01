export const ORDER_STATES = ['PENDIENTE', 'EN_PREPARACION', 'EN_RUTA', 'ENTREGADO', 'NO_ENTREGADO', 'CANCELADO'] as const;
export type OrderState = typeof ORDER_STATES[number];

/** US-024: estado del pedido cuya entrega se registró como NO_ENTREGADA y espera reprogramación. */
export const UNDELIVERED_ORDER_STATE = 'NO_ENTREGADO' satisfies OrderState;

/**
 * Transiciones manuales (PATCH /orders/:id/status).
 * NO_ENTREGADO solo lo asigna el registro de una entrega fallida (US-017) y solo vuelve a PENDIENTE
 * reprogramando con una ventana nueva (US-024); a mano únicamente admite la cancelación.
 */
export const ORDER_TRANSITIONS: Record<OrderState, readonly OrderState[]> = {
  PENDIENTE: ['EN_PREPARACION', 'CANCELADO'],
  EN_PREPARACION: ['EN_RUTA', 'CANCELADO'],
  EN_RUTA: ['ENTREGADO', 'CANCELADO'],
  ENTREGADO: [],
  NO_ENTREGADO: ['CANCELADO'],
  CANCELADO: [],
};

/** Estados desde los que una entrega fallida deja el pedido en NO_ENTREGADO. */
export const UNDELIVERABLE_FROM: readonly OrderState[] = ['PENDIENTE', 'EN_PREPARACION', 'EN_RUTA'];

export function isAllowedOrderTransition(from: string, to: OrderState): boolean {
  return (ORDER_TRANSITIONS[from as OrderState] ?? []).includes(to);
}
