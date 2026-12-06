import { isEn, tr } from '@/i18n';
const pad = (n: number) => String(n).padStart(2, '0');

/** مفتاح اليوم المحلي YYYY-MM-DD */
export function dayKey(d: Date = new Date()): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function parseDayKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

const WD_AR = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
const WD_EN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const WDS_AR = ['أحد', 'اثن', 'ثلا', 'أرب', 'خمي', 'جمع', 'سبت'];
const WDS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
/** أسماء الأيام بلغة الواجهة */
export const weekdayName = (i: number) => (isEn() ? WD_EN : WD_AR)[i];
export const weekdayShort = (i: number) => (isEn() ? WDS_EN : WDS_AR)[i];

export function formatTime(d: Date): string {
  let h = d.getHours();
  const m = d.getMinutes();
  const suffix = h < 12 ? tr('ص', 'AM') : tr('م', 'PM');
  h = h % 12 || 12;
  return `${h}:${pad(m)} ${suffix}`;
}

export function formatMinuteOfDay(min: number): string {
  const d = new Date();
  d.setHours(Math.floor(min / 60), min % 60, 0, 0);
  return formatTime(d);
}

export function hijriDate(d: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat(isEn() ? 'en-u-ca-islamic-umalqura-nu-latn' : 'ar-SA-u-ca-islamic-umalqura-nu-latn', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(d);
  } catch {
    return '';
  }
}

export function gregorianDate(d: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat(isEn() ? 'en-GB-u-ca-gregory-nu-latn' : 'ar-SA-u-ca-gregory-nu-latn', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    }).format(d);
  } catch {
    return `${weekdayName(d.getDay())} ${dayKey(d)}`;
  }
}

/** شهر هجري رقمي (لزيادة العشاء في رمضان مع أم القرى) */
export function hijriMonth(d: Date): number | null {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { month: 'numeric' }).formatToParts(d);
    const m = parts.find(p => p.type === 'month');
    return m ? Number(m.value) : null;
  } catch {
    return null;
  }
}

/** التاريخ الهجري (أم القرى) كأرقام: يوم/شهر/سنة */
export function hijriParts(d: Date): { day: number; month: number; year: number } | null {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' }).formatToParts(d);
    const get = (t: string) => Number(parts.find(p => p.type === t)?.value.replace(/\D/g, ''));
    const r = { day: get('day'), month: get('month'), year: get('year') };
    return r.day && r.month ? r : null;
  } catch {
    return null;
  }
}

/** مدة قصيرة: «٣ س ١٠ د» / «3h 10m» */
export function durationText(ms: number): string {
  const m = Math.max(0, Math.round(ms / 60_000));
  if (m < 60) return tr(`${m} د`, `${m} min`);
  const h = Math.floor(m / 60);
  return m % 60 ? tr(`${h} س ${m % 60} د`, `${h}h ${m % 60}m`) : tr(`${h} س`, `${h}h`);
}
