import raw from './religious-texts.json';
import type { IntentionContent, IntentionId, ReligiousTexts } from '@/models/types';

export const TEXTS = raw as unknown as ReligiousTexts;

export const INTENTIONS: IntentionContent[] = TEXTS.intentions;

export function intentionById(id: IntentionId): IntentionContent | undefined {
  return INTENTIONS.find(i => i.id === id);
}

export function intentionLabel(id: IntentionId, custom?: string): string {
  if (id === 'custom') return custom?.trim() || 'نية خاصة';
  return intentionById(id)?.title ?? id;
}

/** نص ثابت لكل يوم (يتغير يوميًا) */
export function pickForDate<T>(arr: T[], date: string): T {
  let h = 0;
  for (const c of date) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return arr[h % arr.length];
}
