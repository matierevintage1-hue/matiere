import type { DhikrCategory } from '@/models/types';

/** كم ذكر اكتمل من الفئة */
export function categoryProgress(cat: DhikrCategory, counts: number[] | undefined) {
  const total = cat.items.length;
  const done = cat.items.filter((d, i) => (counts?.[i] ?? 0) >= d.count).length;
  return { done, total };
}
