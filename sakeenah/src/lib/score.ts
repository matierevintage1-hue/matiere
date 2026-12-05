import { PRAYER_KEYS, type DayLog, type PrayerStatus } from '@/models/types';

/**
 * نتيجة اليوم من 100 — مؤشر شخصي للتشجيع فقط، لا حكم على قبول العمل.
 * الصلوات 50، الأذكار 20 (10+10)، ورد القرآن 10، النيات المحققة 20.
 */
const PRAYER_WEIGHT: Record<PrayerStatus, number> = { jamaah: 1, ontime: 0.9, late: 0.5, missed: 0 };

export function prayerScore(day: DayLog): number {
  return PRAYER_KEYS.reduce((sum, k) => sum + (day.prayers[k] ? PRAYER_WEIGHT[day.prayers[k]!] : 0), 0) / 5;
}

export function dayScore(day: DayLog | undefined, quranGoal: number): number {
  if (!day) return 0;
  const prayers = prayerScore(day) * 50;
  const adhkar = (day.adhkarMorning ? 10 : 0) + (day.adhkarEvening ? 10 : 0);
  const quran = quranGoal > 0 ? Math.min(day.quranPages / quranGoal, 1) * 10 : day.quranPages > 0 ? 10 : 0;
  const intentions = day.intentions.length ? (day.fulfilled.length / day.intentions.length) * 20 : 0;
  return Math.round(prayers + adhkar + quran + intentions);
}

/** يوم «حاضر»: سجّل فيه المستخدم أي شيء */
export function isActiveDay(day: DayLog | undefined): boolean {
  if (!day) return false;
  return (
    day.intentions.length > 0 ||
    Object.keys(day.prayers).length > 0 ||
    day.adhkarMorning ||
    day.adhkarEvening ||
    day.quranPages > 0 ||
    !!day.reviewedAt
  );
}
