// الحفظ والمراجعة: تكرار متباعد بسيط. كلما أتقنت المقطع طالت المدة حتى مراجعته التالية.
import type { HifzItem } from '@/models/types';
import { addDays, dayKey, parseDayKey } from './dates';

/** أيام حتى المراجعة التالية لكل مستوى */
export const INTERVALS = [1, 2, 4, 7, 14, 30, 60, 120];

export function newHifz(surah: number, from: number, to: number, today: string): HifzItem {
  return { id: `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`, surah, from, to, level: 0, due: dayKey(addDays(parseDayKey(today), 1)), added: today, reviews: 0 };
}

/** نتيجة المراجعة: أتقنتها ← يرتفع المستوى، تحتاج مراجعة ← يرجع للبداية وتُراجع غدًا */
export function review(item: HifzItem, good: boolean, today: string): HifzItem {
  const level = good ? Math.min(INTERVALS.length - 1, item.level + 1) : 0;
  return { ...item, level, reviews: item.reviews + 1, due: dayKey(addDays(parseDayKey(today), INTERVALS[level])) };
}

export const isDue = (item: HifzItem, today: string) => item.due <= today;
