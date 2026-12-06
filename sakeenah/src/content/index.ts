import { isEn, tr } from '@/i18n';
import raw from './religious-texts.json';
import type { IntentionContent, IntentionId, ReligiousTexts } from '@/models/types';

type Raw = Record<string, unknown>;

/** يجعل الحقول تُقرأ بلغة الواجهة: field ← field_en في الإنجليزية (النص العربي يبقى كما هو) */
function localize<T extends object>(obj: T, fields: string[]): T {
  const o = obj as Raw;
  for (const f of fields) {
    const ar = o[f] as string | undefined;
    const en = o[`${f}_en`] as string | undefined;
    Object.defineProperty(o, f, { enumerable: true, configurable: true, get: () => (isEn() ? en ?? ar : ar) });
  }
  // ترجمة المعنى تظهر في الإنجليزية فقط
  const meaning = o.meaning_en as string | undefined;
  if (meaning) Object.defineProperty(o, 'meaning', { enumerable: true, configurable: true, get: () => (isEn() ? meaning : undefined) });
  return obj;
}

const data = raw as unknown as ReligiousTexts;
data.intentions.forEach(i => {
  localize(i, ['title', 'niyyah']);
  localize(i.evidence, ['source']);
});
data.closingDuas.forEach(d => localize(d, ['source']));
data.encouragement.forEach(e => localize(e, ['source']));

export const TEXTS = data;

export const INTENTIONS: IntentionContent[] = TEXTS.intentions;

export function intentionById(id: IntentionId): IntentionContent | undefined {
  return INTENTIONS.find(i => i.id === id);
}

export function intentionLabel(id: IntentionId, custom?: string): string {
  if (id === 'custom') return custom?.trim() || tr('نية خاصة', 'Personal intention');
  return intentionById(id)?.title ?? id;
}

/** نص ثابت لكل يوم (يتغير يوميًا) */
export function pickForDate<T>(arr: T[], date: string): T {
  let h = 0;
  for (const c of date) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return arr[h % arr.length];
}
