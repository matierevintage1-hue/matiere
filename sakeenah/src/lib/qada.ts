// قضاء الفوائت: كل صلاة سُجّلت «فاتت» تدخل القائمة حتى يُعلَّم أنها قُضيت.
import { PRAYER_KEYS, type DayLog, type PrayerKey, type Settings } from '@/models/types';

export interface QadaItem {
  date: string;
  prayer: PrayerKey;
}

/** الفوائت المسجلة في التطبيق ولم تُقضَ بعد (الأحدث أولًا) */
export function pendingQada(days: Record<string, DayLog>): QadaItem[] {
  const out: QadaItem[] = [];
  for (const d of Object.values(days)) {
    for (const p of PRAYER_KEYS) {
      if (d.prayers[p] === 'missed' && !d.qadaDone?.includes(p)) out.push({ date: d.date, prayer: p });
    }
  }
  return out.sort((a, b) => (a.date === b.date ? PRAYER_KEYS.indexOf(a.prayer) - PRAYER_KEYS.indexOf(b.prayer) : b.date.localeCompare(a.date)));
}

/** المجموع لكل صلاة: المسجلة + القديمة المدخلة يدويًا */
export function qadaTotals(days: Record<string, DayLog>, extra: Settings['qadaExtra']): Record<PrayerKey, number> {
  const totals = Object.fromEntries(PRAYER_KEYS.map(p => [p, extra[p] ?? 0])) as Record<PrayerKey, number>;
  for (const q of pendingQada(days)) totals[q.prayer]++;
  return totals;
}

/** عدد القضاء المسجل منذ البداية (للتشجيع) */
export function qadaMadeCount(days: Record<string, DayLog>): number {
  return Object.values(days).reduce((n, d) => n + (d.qadaDone?.length ?? 0), 0);
}
