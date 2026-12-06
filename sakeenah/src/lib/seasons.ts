// مواسم العبادة: رمضان، صيام النوافل، يوم الجمعة — حسب تقويم أم القرى على الجهاز.
import { tr } from '@/i18n';
import type { Settings } from '@/models/types';
import { addDays, hijriParts } from './dates';

export function isRamadan(d: Date, settings: Pick<Settings, 'ramadanMode'>): boolean {
  if (settings.ramadanMode === 'on') return true;
  if (settings.ramadanMode === 'off') return false;
  return hijriParts(d)?.month === 9;
}

export const isFriday = (d: Date) => d.getDay() === 5;

export type SunnahFast = 'arafah' | 'ashura' | 'tasua' | 'white' | 'monday' | 'thursday' | 'shawwal';

/** صيام نافلة مستحب في هذا اليوم (لا يشمل رمضان وأيام العيد والتشريق) */
export function sunnahFast(d: Date, settings: Pick<Settings, 'ramadanMode'>): SunnahFast | null {
  if (isRamadan(d, settings)) return null;
  const h = hijriParts(d);
  if (h) {
    // أيام يحرم صومها: عيد الفطر، عيد الأضحى وأيام التشريق
    if (h.month === 10 && h.day === 1) return null;
    if (h.month === 12 && h.day >= 10 && h.day <= 13) return null;
    if (h.month === 12 && h.day === 9) return 'arafah';
    if (h.month === 1 && h.day === 10) return 'ashura';
    if (h.month === 1 && h.day === 9) return 'tasua';
    if (h.day >= 13 && h.day <= 15) return 'white';
  }
  if (d.getDay() === 1) return 'monday';
  if (d.getDay() === 4) return 'thursday';
  if (h && h.month === 10) return 'shawwal';
  return null;
}

export function fastLabel(f: SunnahFast): string {
  switch (f) {
    case 'arafah': return tr('صيام يوم عرفة', 'Fasting the Day of Arafah');
    case 'ashura': return tr('صيام يوم عاشوراء', 'Fasting the Day of Ashura');
    case 'tasua': return tr('صيام تاسوعاء', 'Fasting the 9th of Muharram');
    case 'white': return tr('صيام الأيام البيض', 'Fasting the White Days');
    case 'monday': return tr('صيام الإثنين', 'Monday fast');
    case 'thursday': return tr('صيام الخميس', 'Thursday fast');
    case 'shawwal': return tr('صيام الست من شوال', 'Six days of Shawwal');
  }
}

/** فضل مختصر مع مصدره (TODO مراجعة: أحاديث مشهورة صحيحة) */
export function fastVirtue(f: SunnahFast): string {
  switch (f) {
    case 'arafah': return tr('«يكفّر السنة الماضية والباقية» — رواه مسلم', '“It expiates the sins of the previous year and the coming year.” — Muslim');
    case 'ashura': return tr('«يكفّر السنة الماضية» — رواه مسلم', '“It expiates the sins of the previous year.” — Muslim');
    case 'tasua': return tr('«لئن بقيت إلى قابل لأصومن التاسع» — رواه مسلم', '“If I live until next year, I will fast the ninth.” — Muslim');
    case 'white': return tr('صيام ثلاثة أيام من كل شهر صيام الدهر كله — متفق عليه', 'Fasting three days of every month is like fasting the whole year — Al-Bukhari & Muslim');
    case 'monday':
    case 'thursday': return tr('«تُعرض الأعمال يوم الإثنين والخميس، فأحب أن يُعرض عملي وأنا صائم» — رواه الترمذي', '“Deeds are presented on Monday and Thursday, and I love that my deeds be presented while I am fasting.” — At-Tirmidhi');
    case 'shawwal': return tr('«من صام رمضان ثم أتبعه ستًا من شوال كان كصيام الدهر» — رواه مسلم', '“Whoever fasts Ramadan then follows it with six of Shawwal, it is as if he fasted the whole year.” — Muslim');
  }
}

export const tomorrow = (d: Date = new Date()) => addDays(d, 1);
