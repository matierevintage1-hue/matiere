import type { DayLog, PrayerKey } from '@/models/types';
import { PRAYER_KEYS } from '@/models/types';

/** كل صلاة مسجّلة (جماعة/في وقتها/متأخرة) تكبّر زرعة اليوم. «فاتت» لا تذبلها — فقط لا تكبر. */
export function plantedCount(day?: DayLog): number {
  if (!day) return 0;
  return PRAYER_KEYS.filter(p => day.prayers[p] && day.prayers[p] !== 'missed').length;
}

export function allJamaah(day?: DayLog): boolean {
  return !!day && PRAYER_KEYS.every(p => day.prayers[p] === 'jamaah');
}

/** أول صلاة لم تُسجّل بعد */
export function nextToPlant(day: DayLog): PrayerKey | null {
  return PRAYER_KEYS.find(p => !day.prayers[p]) ?? null;
}
