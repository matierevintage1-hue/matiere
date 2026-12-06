// لغة الواجهة: العربية (افتراضيًا) أو الإنجليزية.
// tr('نص عربي', 'English text') يُرجع النص بحسب اللغة الحالية.
// عند تغيير اللغة يُعاد بناء شجرة التطبيق بالكامل (key={lang}) فتُقرأ النصوص من جديد.
export type Lang = 'ar' | 'en';

let current: Lang = 'ar';

export function setLang(l: Lang) {
  current = l;
}
export const getLang = (): Lang => current;
export const isEn = (): boolean => current === 'en';
export const tr = (ar: string, en: string): string => (current === 'en' ? en : ar);


/** جدول نصوص ثابت يُقرأ بحسب اللغة وقت الاستخدام: { key: ['عربي', 'English'] } */
export function localized<K extends string>(m: Record<K, [string, string]>): Record<K, string> {
  const out = {} as Record<K, string>;
  for (const k of Object.keys(m) as K[]) {
    Object.defineProperty(out, k, { enumerable: true, get: () => tr(m[k][0], m[k][1]) });
  }
  return out;
}
