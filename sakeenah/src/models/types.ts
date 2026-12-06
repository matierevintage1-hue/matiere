// النماذج الأساسية لتطبيق سكينة. كل البيانات تُحفظ محليًا على الجهاز فقط.

export type PrayerKey = 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha';
export const PRAYER_KEYS: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];

/** حالة الصلاة: جماعة / في وقتها / متأخرة / فاتت */
export type PrayerStatus = 'jamaah' | 'ontime' | 'late' | 'missed';

export type IntentionId =
  | 'work'
  | 'study'
  | 'sport'
  | 'parents'
  | 'eating'
  | 'sleep'
  | 'kinship'
  | 'helping'
  | 'custom';

/** سجل يوم واحد — المفتاح هو التاريخ المحلي YYYY-MM-DD */
export interface DayLog {
  date: string;
  intentions: IntentionId[];
  customIntention?: string;
  /** النيات التي عمل بها المستخدم (يحددها في الميزان) */
  fulfilled: IntentionId[];
  prayers: Partial<Record<PrayerKey, PrayerStatus>>;
  adhkarMorning: boolean;
  adhkarEvening: boolean;
  quranPages: number;
  best?: string;
  improve?: string;
  /** وقت إنهاء الميزان (ms) */
  reviewedAt?: number;
  /** تقدّم عدّاد الأذكار لكل فئة: عدد المرات المقروءة لكل ذكر */
  adhkarProgress?: Partial<Record<DhikrCategory['id'], number[]>>;
}

export type CalcMethodId =
  | 'UmmAlQura'
  | 'MuslimWorldLeague'
  | 'Egyptian'
  | 'Karachi'
  | 'Dubai'
  | 'Kuwait'
  | 'Qatar'
  | 'NorthAmerica';

export type ThemePref = 'system' | 'light' | 'dark';

export interface SavedLocation {
  latitude: number;
  longitude: number;
  label?: string;
}

/** وقت على مدار اليوم: دقائق منذ منتصف الليل */
export type MinuteOfDay = number;

export interface Settings {
  calcMethod: CalcMethodId;
  asrHanafi: boolean;
  location?: SavedLocation;
  theme: ThemePref;
  /** لغة الواجهة */
  lang: 'ar' | 'en';
  /** إشعار النية: كم دقيقة بعد الفجر */
  niyyahOffsetMin: number;
  niyyahEnabled: boolean;
  /** إشعار الميزان: بعد العشاء بكذا دقيقة، أو وقت ثابت */
  mizanMode: 'afterIsha' | 'fixed';
  mizanOffsetMin: number;
  mizanFixed: MinuteOfDay;
  mizanEnabled: boolean;
  /** تذكير اختياري لكل نية */
  intentionReminders: Partial<Record<IntentionId, MinuteOfDay>>;
  /** ورد القرآن اليومي بالصفحات */
  quranGoalPages: number;
  quranFontSize: number;
  /** آخر موضع قراءة */
  lastRead?: { surah: number; ayah: number };
  /** عدد الختمات المكتملة */
  khatmat?: number;
  tasbeeh: { phrase: number; target: number; count: number; total: number };
  haptics: boolean;
}

export const DEFAULT_SETTINGS: Settings = {
  calcMethod: 'UmmAlQura',
  asrHanafi: false,
  theme: 'system',
  lang: 'ar',
  niyyahOffsetMin: 20,
  niyyahEnabled: true,
  mizanMode: 'afterIsha',
  mizanOffsetMin: 90,
  mizanFixed: 22 * 60,
  mizanEnabled: true,
  intentionReminders: {},
  quranGoalPages: 2,
  quranFontSize: 26,
  tasbeeh: { phrase: 0, target: 33, count: 0, total: 0 },
  haptics: true,
};

export function emptyDay(date: string): DayLog {
  return {
    date,
    intentions: [],
    fulfilled: [],
    prayers: {},
    adhkarMorning: false,
    adhkarEvening: false,
    quranPages: 0,
  };
}

/* ---------- المحتوى الديني (src/content/religious-texts.json) ---------- */

export type EvidenceKind = 'ayah' | 'hadith' | 'athar';

export interface Evidence {
  kind: EvidenceKind;
  text: string;
  /** مثل: متفق عليه، رواه مسلم، [الإسراء: 23] */
  source: string;
  /** ترجمة المعنى (تظهر في الواجهة الإنجليزية فقط) */
  meaning?: string;
}

export interface IntentionContent {
  id: IntentionId;
  title: string;
  icon: string;
  /** صياغة النية بلسان المستخدم */
  niyyah: string;
  evidence: Evidence;
}

export interface Dua {
  text: string;
  source: string;
  meaning?: string;
}

export interface ReligiousTexts {
  intentions: IntentionContent[];
  closingDuas: Dua[];
  encouragement: Evidence[];
}

/* ---------- الأذكار ---------- */

export interface Dhikr {
  /** نص الذكر (إن لم يكن آيات) */
  text?: string;
  /** آيات من المصحف المضمَّن: [سورة، من آية، إلى آية] */
  q?: [number, number, number];
  title?: string;
  /** الاستعاذة قبل الآيات */
  opening?: string;
  bismillah?: boolean;
  count: number;
  source?: string;
  note?: string;
  /** ترجمة المعنى (الواجهة الإنجليزية فقط) */
  meaning?: string;
}

export interface DhikrCategory {
  id: 'morning' | 'evening' | 'prayer' | 'sleep' | 'wake';
  title: string;
  icon: string;
  items: Dhikr[];
}
