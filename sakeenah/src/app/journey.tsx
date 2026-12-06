import React, { useMemo, useState } from 'react';
import { isEn, tr } from '@/i18n';
import { View } from 'react-native';
import { BarChart, type Bar } from '@/components/BarChart';
import { Icon } from '@/components/Icon';
import { AppText, Card, Row, Screen, Section, Segmented } from '@/components/ui';
import { addDays, dayKey, parseDayKey, weekdayShort } from '@/lib/dates';
import { computeInsights, streak } from '@/lib/insights';
import { dayScore, isActiveDay, prayerScore } from '@/lib/score';
import { useStore } from '@/storage/store';
import { space, useTheme } from '@/theme';

type Range = 'week' | 'month';

export default function JourneyScreen() {
  const t = useTheme();
  const { days, settings, today } = useStore();
  const [range, setRange] = useState<Range>('week');

  const data = useMemo(() => {
    const n = range === 'week' ? 7 : 30;
    const end = parseDayKey(today);
    const keys = Array.from({ length: n }, (_, i) => dayKey(addDays(end, -(n - 1 - i))));
    const logs = keys.map(k => days[k]);
    const bars: Bar[] = keys.map((k, i) => {
      const d = parseDayKey(k);
      const log = days[k];
      const label = range === 'week' ? weekdayShort(d.getDay()) : i % 5 === 0 || k === today ? String(d.getDate()) : '';
      return { label, value: isActiveDay(log) ? dayScore(log, settings.quranGoalPages) : null, highlight: k === today };
    });
    const active = logs.filter(isActiveDay);
    const avg = active.length ? Math.round(active.reduce((s, d) => s + dayScore(d, settings.quranGoalPages), 0) / active.length) : null;
    const prayerPct = active.length ? Math.round((active.reduce((s, d) => s + prayerScore(d!), 0) / active.length) * 100) : null;
    const adhkarDays = active.filter(d => d!.adhkarMorning || d!.adhkarEvening).length;
    const pages = active.reduce((s, d) => s + d!.quranPages, 0);
    return { bars, avg, prayerPct, adhkarDays, pages, activeCount: active.length, n };
  }, [days, range, today, settings.quranGoalPages]);

  const s = streak(days, parseDayKey(today));
  const insights = useMemo(() => computeInsights(days, settings.quranGoalPages, parseDayKey(today)), [days, settings.quranGoalPages, today]);

  return (
    <Screen title={tr('رحلتي', 'My journey')} back>

      {/* السلسلة — بلطف */}
      <Card tone="sand" style={{ marginBottom: space.xl }}>
        <Row gap={space.md}>
          <Icon name="leaf" color={t.sand} size={26} />
          <View style={{ flex: 1 }}>
            {s > 0 ? (
              <>
                <AppText variant="label">{isEn() ? (s === 1 ? '1 day present' : `${s} days in a row`) : s === 1 ? 'يوم حاضر' : s === 2 ? 'يومان متتاليان' : `${s} أيام متتالية`}</AppText>
                <AppText variant="caption">{tr('أحب الأعمال إلى الله أدومها وإن قلّ', 'The most beloved deeds to Allah are the most consistent, even if small')}</AppText>
              </>
            ) : (
              <>
                <AppText variant="label">{tr('كل رحلة تبدأ بخطوة', 'Every journey starts with a step')}</AppText>
                <AppText variant="caption">{tr('سجّل أي شيء اليوم وتبدأ رحلتك', 'Log anything today to begin your journey')}</AppText>
              </>
            )}
          </View>
        </Row>
      </Card>

      <Section title={tr('نتيجة الأيام', 'Daily scores')}>
        <Segmented<Range>
          options={[
            { value: 'week', label: tr('آخر ٧ أيام', 'Last 7 days') },
            { value: 'month', label: tr('آخر ٣٠ يوم', 'Last 30 days') },
          ]}
          value={range}
          onChange={setRange}
        />
        <Card style={{ marginTop: space.sm }}>
          <BarChart bars={data.bars} />
          <Row style={{ justifyContent: 'space-between', marginTop: space.md }}>
            <Stat label={tr('المتوسط', 'Average')} value={data.avg != null ? String(data.avg) : '—'} />
            <Stat label={tr('الصلاة', 'Prayer')} value={data.prayerPct != null ? `${data.prayerPct}٪` : '—'} />
            <Stat label={tr('أيام الأذكار', 'Adhkar days')} value={`${data.adhkarDays}`} />
            <Stat label={tr('صفحات', 'Pages')} value={`${data.pages}`} />
          </Row>
        </Card>
      </Section>

      <Section title={tr('ملاحظات لك', 'Insights for you')}>
        {insights.length === 0 ? (
          <Card>
            <AppText variant="caption">{tr('بعد أسبوع أو أسبوعين من التسجيل بتظهر لك هنا ملاحظات عن عاداتك. كلها محسوبة على جهازك فقط.', 'After a week or two of logging, insights about your habits will appear here — all computed on your device only.')}</AppText>
          </Card>
        ) : (
          <View style={{ gap: space.sm }}>
            {insights.map(i => (
              <Card key={i.id} tone={i.tone === 'good' ? 'primary' : 'surface'}>
                <Row gap={space.md} style={{ alignItems: 'flex-start' }}>
                  <Icon name={i.tone === 'good' ? 'sparkle' : 'leaf'} color={i.tone === 'good' ? t.primary : t.sand} size={20} />
                  <AppText style={{ flex: 1 }}>{i.text}</AppText>
                </Row>
              </Card>
            ))}
          </View>
        )}
      </Section>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ alignItems: 'center', flex: 1 }}>
      <AppText variant="heading">{value}</AppText>
      <AppText variant="caption">{label}</AppText>
    </View>
  );
}
