import { BadRequestException } from '@nestjs/common';

const LIMA_OFFSET_MS = 5 * 60 * 60 * 1000;

/** Minuto del día en America/Lima (UTC−05:00, sin horario de verano). */
function limaMinute(date: Date) {
  const lima = new Date(date.getTime() - LIMA_OFFSET_MS);
  return lima.getUTCHours() * 60 + lima.getUTCMinutes() + lima.getUTCSeconds() / 60 + lima.getUTCMilliseconds() / 60000;
}

/** Horario de atención: 7:00–13:00 y 14:00–20:00. El cierre de un turno puede terminar una ventana, no empezarla. */
function withinStoreHours(date: Date, isEnd: boolean) {
  const minute = limaMinute(date);
  return (minute >= 420 && (isEnd ? minute <= 780 : minute < 780)) || (minute >= 840 && (isEnd ? minute <= 1200 : minute < 1200));
}

/** Valida y convierte una ventana de entrega (US-004 y US-024). */
export function parseDeliveryWindow(start: string, end: string) {
  const inicio = new Date(start); const fin = new Date(end);
  if (!Number.isFinite(inicio.getTime()) || !Number.isFinite(fin.getTime()) || fin <= inicio) throw new BadRequestException('La ventana de entrega debe tener un fin posterior al inicio.');
  if (!withinStoreHours(inicio, false) || !withinStoreHours(fin, true)) throw new BadRequestException('La ventana debe comenzar y terminar dentro del horario de atención: 7:00 AM–1:00 PM y 2:00 PM–8:00 PM (America/Lima). El inicio debe ser anterior al cierre del turno.');
  return { inicio, fin };
}
