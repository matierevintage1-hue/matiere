import { CalculationMethod, Coordinates, Madhab, PrayerTimes } from 'adhan';
import type { CalcMethodId, PrayerKey, SavedLocation, Settings } from '@/models/types';
import { hijriMonth } from './dates';
import { localized, tr } from '@/i18n';

export const PRAYER_NAMES: Record<PrayerKey, string> = localized({
  fajr: ['الفجر', 'Fajr'],
  dhuhr: ['الظهر', 'Dhuhr'],
  asr: ['العصر', 'Asr'],
  maghrib: ['المغرب', 'Maghrib'],
  isha: ['العشاء', 'Isha'],
});

const METHOD_LABELS = localized<CalcMethodId>({
  UmmAlQura: ['أم القرى (السعودية)', 'Umm Al-Qura (Saudi Arabia)'],
  MuslimWorldLeague: ['رابطة العالم الإسلامي', 'Muslim World League'],
  Egyptian: ['الهيئة المصرية العامة للمساحة', 'Egyptian General Authority of Survey'],
  Karachi: ['جامعة العلوم الإسلامية بكراتشي', 'University of Islamic Sciences, Karachi'],
  Dubai: ['دبي', 'Dubai'],
  Kuwait: ['الكويت', 'Kuwait'],
  Qatar: ['قطر', 'Qatar'],
  NorthAmerica: ['أمريكا الشمالية (ISNA)', 'North America (ISNA)'],
});
export const CALC_METHODS: { id: CalcMethodId; label: string }[] = (Object.keys(METHOD_LABELS) as CalcMethodId[]).map(id => ({
  id,
  get label() {
    return METHOD_LABELS[id];
  },
}));

/** موقع افتراضي (مكة المكرمة) إلى أن يسمح المستخدم بالموقع */
export const FALLBACK_LOCATION: SavedLocation = { latitude: 21.4225, longitude: 39.8262, get label() {
    return tr('مكة المكرمة', 'Makkah');
  },
};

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
