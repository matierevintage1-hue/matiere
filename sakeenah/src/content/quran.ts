// نص المصحف (الرسم العثماني) من «موسوعة القرآن الكريم» quranenc.com عبر حزمة quran-json.
// يُحمَّل عند أول استخدام فقط، ويعمل بدون إنترنت.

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
export function arabicNumber(n: number): string {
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
