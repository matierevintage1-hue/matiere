// نص المصحف (الرسم العثماني) من «موسوعة القرآن الكريم» quranenc.com عبر حزمة quran-json.
// يُحمَّل عند أول استخدام فقط، ويعمل بدون إنترنت.

import { isEn } from '@/i18n';

export interface Surah {
  id: number;
  name: string;
  transliteration: string;
  type: 'meccan' | 'medinan';
  total_verses: number;
  verses: { id: number; text: string }[];
}

let cache: Surah[] | null = null;

export function quran(): Surah[] {
  if (!cache) cache = require('quran-json/dist/quran.json') as Surah[];
  return cache;
}

export function surah(id: number): Surah {
  return quran()[id - 1];
}

/** آيات متتالية من سورة */
export function ayat(surahId: number, from: number, to: number): string[] {
  return surah(surahId).verses.slice(from - 1, to).map(v => v.text);
}

const AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
/** أرقام بلغة الواجهة (هندية في العربية، لاتينية في الإنجليزية) */
export function arabicNumber(n: number): string {
  return isEn() ? String(n) : arabicDigits(n);
}
/** أرقام هندية دائمًا (لأرقام الآيات داخل نص المصحف) */
export function arabicDigits(n: number): string {
  return String(n).replace(/\d/g, d => AR_DIGITS[Number(d)]);
}

/** إزالة التشكيل والرموز لتسهيل البحث */
export function normalizeArabic(s: string): string {
  return s
    .replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g, '')
    .replace(/[ٱأإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .trim();
}

export const BISMILLAH = 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ';

/** اسم السورة بلغة الواجهة (الإنجليزية: النقحرة اللاتينية) */
export function surahName(id: number): string {
  const s = surah(id);
  return isEn() ? s.transliteration : s.name;
}
/** «سورة البقرة» / «Surah Al-Baqarah» */
export function surahTitle(id: number): string {
  return isEn() ? `Surah ${surah(id).transliteration}` : `سورة ${surah(id).name}`;
}

/** ترجمة معاني القرآن بالإنجليزية (صحيح إنترناشونال، عبر quranenc.com) — تُحمَّل عند الحاجة فقط */
let enCache: { names: string[]; verses: string[][] } | null = null;
function en() {
  if (!enCache) enCache = require('./quran-en.json') as { names: string[]; verses: string[][] };
  return enCache;
}
export const surahMeaning = (id: number): string => en().names[id - 1];
export const verseTranslation = (surahId: number, ayah: number): string => en().verses[surahId - 1]?.[ayah - 1] ?? '';
