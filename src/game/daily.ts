import { EPOCH } from './config';

const DAY_MS = 86_400_000;

// Usa o calendário local do jogador, então a molécula troca à meia-noite local.
function localDayUtc(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
}

const epochUtc = Date.UTC(EPOCH.year, EPOCH.month - 1, EPOCH.day);

export function dayIndex(date: Date): number {
  return Math.floor((localDayUtc(date) - epochUtc) / DAY_MS);
}

export function dayNumber(date: Date): number {
  return dayIndex(date) + 1;
}

export function dailyMoleculeId(order: readonly string[], date: Date): string {
  const index = ((dayIndex(date) % order.length) + order.length) % order.length;
  return order[index];
}

export function dateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function msUntilNextDay(date: Date): number {
  const next = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  return next.getTime() - date.getTime();
}
