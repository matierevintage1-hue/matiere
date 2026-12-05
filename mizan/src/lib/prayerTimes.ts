import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from 'adhan';
import type { CalcMethodId, PrayerKey, SavedLocation, Settings } from '@/models/types';
import { hijriMonth } from './dates';

export const PRAYER_NAMES: Record<PrayerKey, string> = {
  fajr: 'الفجر',
  dhuhr: 'الظهر',
  asr: 'العصر',
  maghrib: 'المغرب',
  isha: 'العشاء',
};

export const CALC_METHODS: { id: CalcMethodId; label: string }[] = [
  { id: 'UmmAlQura', label: 'أم القرى (السعودية)' },
  { id: 'MuslimWorldLeague', label: 'رابطة العالم الإسلامي' },
  { id: 'Egyptian', label: 'الهيئة المصرية العامة للمساحة' },
  { id: 'Karachi', label: 'جامعة العلوم الإسلامية بكراتشي' },
  { id: 'Dubai', label: 'دبي' },
  { id: 'Kuwait', label: 'الكويت' },
  { id: 'Qatar', label: 'قطر' },
  { id: 'NorthAmerica', label: 'أمريكا الشمالية (ISNA)' },
];

/** موقع افتراضي (مكة المكرمة) إلى أن يسمح المستخدم بالموقع */
export const FALLBACK_LOCATION: SavedLocation = { latitude: 21.4225, longitude: 39.8262, label: 'مكة المكرمة' };

export type DayPrayerTimes = Record<PrayerKey | 'sunrise', Date>;

export function computePrayerTimes(date: Date, settings: Settings): DayPrayerTimes {
  const loc = settings.location ?? FALLBACK_LOCATION;
  const params = CalculationMethod[settings.calcMethod]();
  params.madhab = settings.asrHanafi ? Madhab.Hanafi : Madhab.Shafi;
  const pt = new PrayerTimes(new Coordinates(loc.latitude, loc.longitude), date, params);
  let isha = pt.isha;
  // تقويم أم القرى: العشاء بعد المغرب بساعتين في رمضان بدل ساعة ونصف
  if (settings.calcMethod === 'UmmAlQura' && hijriMonth(date) === 9) {
    isha = new Date(isha.getTime() + 30 * 60_000);
  }
  return { fajr: pt.fajr, sunrise: pt.sunrise, dhuhr: pt.dhuhr, asr: pt.asr, maghrib: pt.maghrib, isha };
}

/** الصلاة الحالية (التي دخل وقتها) والقادمة */
export function currentAndNext(times: DayPrayerTimes, now: Date = new Date()) {
  const keys: PrayerKey[] = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  let current: PrayerKey | null = null;
  let next: PrayerKey | null = null;
  for (const k of keys) {
    if (times[k] <= now) current = k;
    else if (!next) next = k;
  }
  return { current, next };
}
