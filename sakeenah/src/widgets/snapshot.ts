// لقطة البيانات التي تعرضها الودجت (iOS وأندرويد). تُحسب محليًا وتُحفظ في الجهاز فقط.
import { intentionLabel } from '@/content';
import { placeLabel } from '@/content/cities';
import { getLang, isEn, tr } from '@/i18n';
import { addDays, hijriDate } from '@/lib/dates';
import { computePrayerTimes, PRAYER_NAMES } from '@/lib/prayerTimes';
import { PRAYER_KEYS, type DayLog, type Settings } from '@/models/types';

export interface WidgetPrayer {
  /** المفتاح: fajr..isha */
  k: string;
  /** الاسم بالعربي */
  n: string;
  /** الوقت (ms منذ 1970) */
  t: number;
}

export interface WidgetSnapshot {
  v: 1;
  updatedAt: number;
  /** صلوات اليوم وغدًا وبعد غد — لتعمل الودجت حتى لو لم يُفتح التطبيق */
  prayers: WidgetPrayer[];
  /** تاريخ اليوم YYYY-MM-DD الذي تخصه الأرقام التالية */
  date: string;
  hijri: string;
  /** عدد الصلوات المسجلة اليوم (من ٥) */
  logged: number;
  /** النيات بنص قصير */
  niyyah: string;
  adhkarMorning: boolean;
  adhkarEvening: boolean;
  place: string;
  /** لغة التطبيق لنصوص الودجت */
  lang: 'ar' | 'en';
}

export function buildSnapshot(settings: Settings, today: DayLog, now: Date = new Date()): WidgetSnapshot {
  const prayers: WidgetPrayer[] = [];
  const base = new Date(now);
  base.setHours(12, 0, 0, 0);
  for (let i = 0; i < 3; i++) {
    const times = computePrayerTimes(addDays(base, i), settings);
    for (const k of PRAYER_KEYS) prayers.push({ k, n: PRAYER_NAMES[k], t: times[k].getTime() });
  }
  return {
    v: 1,
    updatedAt: now.getTime(),
    prayers,
    date: today.date,
    hijri: hijriDate(now),
    logged: Object.keys(today.prayers).length,
    niyyah: today.intentions.map(id => intentionLabel(id, today.customIntention)).join(isEn() ? ', ' : '، '),
    adhkarMorning: today.adhkarMorning,
    adhkarEvening: today.adhkarEvening,
    place: placeLabel(settings.location?.label) ?? tr('مكة المكرمة', 'Makkah'),
    lang: getLang(),
  };
}

/** الصلاة القادمة من اللقطة */
export function nextPrayer(s: WidgetSnapshot, now = Date.now()): WidgetPrayer | undefined {
  return s.prayers.find(p => p.t > now);
}

/** ذكر قصير يناسب الوقت — يُعرض في الودجت */
export const WIDGET_DHIKR = [
  'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
  'لَا إِلَهَ إِلَّا اللَّهُ',
  'أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ',
  'لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ',
  'سُبْحَانَ اللَّهِ الْعَظِيمِ',
  'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ',
  'الْحَمْدُ لِلَّهِ',
  'اللَّهُ أَكْبَرُ',
  'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ',
  'رَبِّ اغْفِرْ لِي',
];

export function dhikrForHour(d = new Date()): string {
  return WIDGET_DHIKR[(d.getDate() * 24 + d.getHours()) % WIDGET_DHIKR.length];
}
