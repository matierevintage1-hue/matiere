// استكمال الورد: حساب الصفحات (مصحف المدينة ٦٠٤ صفحات) من موضع القراءة.
import { findJuz, findPage, getAyahCountInSurah, getPageMeta, getJuzMeta } from 'quran-meta/hafs';
import { isEn } from '@/i18n';
import type { Settings } from '@/models/types';

export const TOTAL_PAGES = 604;
export type Pos = { surah: number; ayah: number };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const any = (x: number) => x as any;

export const pageOf = (p: Pos): number => findPage(any(p.surah), any(p.ayah));
export const juzOf = (p: Pos): number => findJuz(any(p.surah), any(p.ayah));
export const ayahCount = (surah: number): number => getAyahCountInSurah(any(surah));

/** الآية التالية بعد p، أو null عند نهاية المصحف */
export function nextPos(p: Pos): Pos | null {
  if (p.ayah < ayahCount(p.surah)) return { surah: p.surah, ayah: p.ayah + 1 };
  if (p.surah < 114) return { surah: p.surah + 1, ayah: 1 };
  return null;
}

export function pageStart(page: number): Pos {
  const [surah, ayah] = getPageMeta(any(Math.min(TOTAL_PAGES, Math.max(1, page)))).first;
  return { surah, ayah };
}
export function pageEnd(page: number): Pos {
  const [surah, ayah] = getPageMeta(any(Math.min(TOTAL_PAGES, Math.max(1, page)))).last;
  return { surah, ayah };
}
export function juzStart(juz: number): Pos {
  const [surah, ayah] = getJuzMeta(any(juz)).first;
  return { surah, ayah };
}

/** موضع البدء القادم (ما بعد آخر آية قُرئت) */
export function resumePos(lastRead?: Pos): Pos {
  if (!lastRead) return { surah: 1, ayah: 1 };
  return nextPos(lastRead) ?? { surah: 1, ayah: 1 };
}

/** عدد الصفحات المنجزة بين موضعين (موضع البدء القديم والجديد) */
export function pagesAdvanced(prevLast: Pos | undefined, newLast: Pos): number {
  const from = pageOf(resumePos(prevLast));
  const next = nextPos(newLast);
  const to = next ? pageOf(next) : TOTAL_PAGES + 1;
  return to - from;
}

/** تقدّم الختمة: صفحات مكتملة من ٦٠٤ */
export function khatmaProgress(lastRead?: Pos): number {
  if (!lastRead) return 0;
  const next = nextPos(lastRead);
  return next ? pageOf(next) - 1 : TOTAL_PAGES;
}

/** ورد اليوم: من موضع البدء إلى نهاية الصفحات المتبقية من الهدف */
export function todayWird(settings: Pick<Settings, 'lastRead' | 'quranGoalPages'>, pagesToday: number) {
  const start = resumePos(settings.lastRead);
  const startPage = pageOf(start);
  const remaining = Math.max(0, settings.quranGoalPages - pagesToday);
  const endPage = Math.min(TOTAL_PAGES, startPage + Math.max(1, remaining) - 1);
  return { start, startPage, end: pageEnd(endPage), endPage, remaining, done: remaining === 0 };
}

/** «صفحة واحدة / صفحتان / ٣ صفحات / ١٢ صفحة» */
export function pagesLabel(n: number, num: (n: number) => string = String): string {
  if (isEn()) return n === 1 ? '1 page' : `${n} pages`;
  if (n === 1) return 'صفحة واحدة';
  if (n === 2) return 'صفحتان';
  if (n >= 3 && n <= 10) return `${num(n)} صفحات`;
  return `${num(n)} صفحة`;
}
