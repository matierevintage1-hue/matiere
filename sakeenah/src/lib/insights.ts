import { PRAYER_KEYS, type DayLog } from '@/models/types';
import { isEn, tr } from '@/i18n';
import { addDays, dayKey, parseDayKey, weekdayName } from './dates';
import { PRAYER_NAMES } from './prayerTimes';
import { dayScore, isActiveDay } from './score';

export interface Insight {
  id: string;
  tone: 'good' | 'gentle';
  text: string;
}

const MIN_SAMPLES = 2;

/** أيام متتالية فيها تسجيل، تنتهي اليوم (أو أمس إن لم يُسجَّل اليوم بعد) */
export function streak(days: Record<string, DayLog>, today: Date = new Date()): number {
  let d = isActiveDay(days[dayKey(today)]) ? today : addDays(today, -1);
  let n = 0;
  while (isActiveDay(days[dayKey(d)])) {
    n++;
    d = addDays(d, -1);
  }
  return n;
}

/** ملاحظات بسيطة من بيانات آخر ٨ أسابيع — محلية بالكامل */
export function computeInsights(days: Record<string, DayLog>, quranGoal: number, today: Date = new Date()): Insight[] {
  const since = dayKey(addDays(today, -56));
  const logs = Object.values(days).filter(d => d.date >= since && d.date <= dayKey(today));
  const out: Insight[] = [];

  // ١) صلاة تتأخر في يوم معيّن من الأسبوع
  type Agg = { total: number; weak: number };
  let worst: { prayer: string; weekday: number; rate: number } | null = null;
  for (const p of PRAYER_KEYS) {
    const overall: Agg = { total: 0, weak: 0 };
    const byDay: Agg[] = Array.from({ length: 7 }, () => ({ total: 0, weak: 0 }));
    for (const d of logs) {
      const s = d.prayers[p];
      if (!s) continue;
      const wd = parseDayKey(d.date).getDay();
      const weak = s === 'late' || s === 'missed' ? 1 : 0;
      overall.total++; overall.weak += weak;
      byDay[wd].total++; byDay[wd].weak += weak;
    }
    if (overall.total < 5) continue;
    const base = overall.weak / overall.total;
    byDay.forEach((a, wd) => {
      if (a.total < MIN_SAMPLES) return;
      const rate = a.weak / a.total;
      if (rate >= 0.5 && rate - base >= 0.25 && (!worst || rate > worst.rate)) {
        worst = { prayer: PRAYER_NAMES[p], weekday: wd, rate };
      }
    });
  }
  if (worst) {
    const w = worst as { prayer: string; weekday: number };
    out.push({
      id: 'late-weekday',
      tone: 'gentle',
      text: tr(
        `${w.prayer} يتأخر عندك أيام ${weekdayName(w.weekday)}. يمكن خطة صغيرة لليلة اللي قبلها تفرق؟`,
        `${w.prayer} tends to slip on ${weekdayName(w.weekday)}s. Maybe a small plan the night before could help?`,
      ),
    });
  }

  // ٢) أقوى صلاة عندك
  let best: { name: string; rate: number } | null = null;
  for (const p of PRAYER_KEYS) {
    const logged = logs.filter(d => d.prayers[p]);
    if (logged.length < 5) continue;
    const good = logged.filter(d => d.prayers[p] === 'jamaah' || d.prayers[p] === 'ontime').length / logged.length;
    if (good >= 0.7 && (!best || good > best.rate)) best = { name: PRAYER_NAMES[p], rate: good };
  }
  if (best) {
    const b = best as { name: string; rate: number };
    out.push({ id: 'best-prayer', tone: 'good', text: tr(`ما شاء الله، ${b.name} في وقتها ${Math.round(b.rate * 100)}٪ من الأيام. ثبّتك الله.`, `MashaAllah, ${b.name} was on time ${Math.round(b.rate * 100)}% of days. May Allah keep you steadfast.`) });
  }

  // ٣) أثر النية الصباحية على اليوم
  const withN = logs.filter(d => d.intentions.length > 0);
  const withoutN = logs.filter(d => d.intentions.length === 0 && isActiveDay(d));
  if (withN.length >= 3 && withoutN.length >= 3) {
    const avg = (arr: DayLog[]) => arr.reduce((s, d) => s + dayScore(d, quranGoal), 0) / arr.length;
    const diff = Math.round(avg(withN) - avg(withoutN));
    if (diff >= 8) out.push({ id: 'niyyah-effect', tone: 'good', text: tr(`الأيام اللي تبدأها بنية، نتيجتها أعلى بـ ${diff} نقطة في المتوسط.`, `Days you start with an intention score ${diff} points higher on average.`) });
  }

  // ٤) أذكار الصباح مقابل المساء
  if (logs.length >= 7) {
    const m = logs.filter(d => d.adhkarMorning).length / logs.length;
    const e = logs.filter(d => d.adhkarEvening).length / logs.length;
    if (m - e >= 0.3) out.push({ id: 'evening-adhkar', tone: 'gentle', text: tr('أذكار الصباح ثابتة عندك، والمساء تفوتك أحيانًا. جرّب تقرأها بعد العصر مباشرة.', 'Your morning adhkar are steady; the evening ones slip sometimes. Try reading them right after Asr.') });
    else if (e - m >= 0.3) out.push({ id: 'morning-adhkar', tone: 'gentle', text: tr('أذكار المساء ثابتة عندك، والصباح تفوتك أحيانًا. جرّب تقرأها بعد الفجر قبل الجوال.', 'Your evening adhkar are steady; the morning ones slip sometimes. Try reading them after Fajr, before your phone.') });
  }

  // ٥) القرآن
  const qDays = logs.filter(d => d.quranPages > 0);
  if (qDays.length >= 5) {
    const pages = qDays.reduce((s, d) => s + d.quranPages, 0);
    out.push({ id: 'quran', tone: 'good', text: tr(`قرأت ${pages} صفحة في آخر ٨ أسابيع. القليل الدائم خير من الكثير المنقطع.`, `You read ${pages} pages in the last 8 weeks. A little that lasts beats a lot that stops.`) });
  }

  return out;
}
