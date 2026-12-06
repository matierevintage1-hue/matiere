import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { Icon } from '@/components/Icon';
import { WirdCard } from '@/components/WirdCard';
import { pagesLabel } from '@/lib/wird';
import { PrayerRow } from '@/components/PrayerRow';
import { AppText, Button, Card, PressableScale, Row, Screen, Section, Stepper, ToggleTile } from '@/components/ui';
import { intentionById, intentionLabel } from '@/content';
import { gregorianDate, hijriDate } from '@/lib/dates';
import { useTodayPrayerTimes } from '@/lib/hooks';
import { PRAYER_NAMES } from '@/lib/prayerTimes';
import { PRAYER_KEYS } from '@/models/types';
import { useStore, useToday } from '@/storage/store';
import { radius, space, useTheme } from '@/theme';

function greeting(h: number) {
  if (h < 5) return 'ليلة طيبة';
  if (h < 12) return 'صباح الخير';
  if (h < 17) return 'نهارك سعيد';
  return 'مساء الخير';
}

function untilText(ms: number) {
  const m = Math.max(0, Math.round(ms / 60_000));
  if (m < 60) return `${m} د`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h} س ${m % 60} د` : `${h} س`;
}

export default function TodayScreen() {
  const t = useTheme();
  const { settings } = useStore();
  const { day, update } = useToday();
  const { times, next, now } = useTodayPrayerTimes();
  const afterIsha = now >= times.isha;

  return (
    <Screen>
      {/* الترويسة */}
      <View style={{ marginBottom: space.xl }}>
        <AppText variant="caption">{gregorianDate(now)} · {hijriDate(now)}</AppText>
        <AppText variant="title">{greeting(now.getHours())}</AppText>
        {next ? (
          <AppText variant="caption" color={t.primary}>
            {PRAYER_NAMES[next]} بعد {untilText(times[next].getTime() - now.getTime())}
            {settings.location?.label ? ` · ${settings.location.label}` : ''}
          </AppText>
        ) : null}
      </View>

      {!settings.location ? (
        <PressableScale onPress={() => router.push('/settings')} style={{ marginBottom: space.lg }}>
          <Card>
            <Row>
              <Icon name="location" color={t.sand} />
              <View style={{ flex: 1 }}>
                <AppText variant="label">حدّد مدينتك</AppText>
                <AppText variant="caption">المواقيت الحالية لمكة المكرمة</AppText>
              </View>
              <Icon name="chevron" color={t.muted} size={18} />
            </Row>
          </Card>
        </PressableScale>
      ) : null}

      {/* الميزان بعد العشاء */}
      {afterIsha && !day.reviewedAt ? (
        <PressableScale onPress={() => router.navigate('/mizan')} style={{ marginBottom: space.lg }}>
          <Card tone="sand">
            <Row>
              <Icon name="scale" color={t.sand} />
              <View style={{ flex: 1 }}>
                <AppText variant="label">حان وقت الميزان</AppText>
                <AppText variant="caption">دقيقة مع نفسك قبل النوم</AppText>
              </View>
              <Icon name="chevron" color={t.muted} size={18} />
            </Row>
          </Card>
        </PressableScale>
      ) : null}

      {/* اختصارات */}
      <Row gap={space.sm} style={{ marginBottom: space.xl }}>
        {[
          { icon: 'compass', label: 'القبلة', href: '/qibla' },
          { icon: 'mosque', label: 'المساجد', href: '/mosques' },
          { icon: 'beads', label: 'السبحة', href: '/tasbeeh' },
          { icon: 'quran', label: 'القرآن', href: '/quran' },
        ].map(x => (
          <PressableScale
            key={x.href}
            onPress={() => router.push(x.href as never)}
            accessibilityRole="button"
            style={{ flex: 1, alignItems: 'center', gap: 4, paddingVertical: space.md, borderRadius: radius.md, backgroundColor: t.surface, borderWidth: 0.5, borderColor: t.border }}
          >
            <Icon name={x.icon} color={t.primary} />
            <AppText variant="caption">{x.label}</AppText>
          </PressableScale>
        ))}
      </Row>

      {/* النية */}
      <Section title="نيتي اليوم" action={day.intentions.length ? <Button kind="ghost" title="تعديل" onPress={() => router.push('/niyyah')} style={{ paddingVertical: 4 }} /> : undefined}>
        {day.intentions.length === 0 ? (
          <PressableScale onPress={() => router.push('/niyyah')}>
            <Card tone="primary">
              <Row gap={space.md}>
                <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: t.surface, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="leaf" color={t.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="heading">وش نيتك اليوم؟</AppText>
                  <AppText variant="caption">اختر نياتك في أقل من ٣٠ ثانية</AppText>
                </View>
                <Icon name="chevron" color={t.primary} size={18} />
              </Row>
            </Card>
          </PressableScale>
        ) : (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: space.sm }}>
            {day.intentions.map(id => (
              <Row key={id} gap={6} style={{ backgroundColor: t.primarySoft, borderRadius: radius.pill, paddingHorizontal: 12, paddingVertical: 7 }}>
                <Icon name={intentionById(id)?.icon ?? 'sparkle'} size={16} color={t.primary} />
                <AppText variant="caption" color={t.primary} weight="medium">
                  {intentionLabel(id, day.customIntention)}
                </AppText>
              </Row>
            ))}
          </View>
        )}
      </Section>

      {/* الصلوات */}
      <Section title="صلواتي">
        <Card style={{ paddingVertical: space.xs }}>
          {PRAYER_KEYS.map(p => (
            <PrayerRow
              key={p}
              prayer={p}
              time={times[p]}
              status={day.prayers[p]}
              upcoming={times[p] > now}
              onChange={s =>
                update(d => {
                  const prayers = { ...d.prayers };
                  if (s) prayers[p] = s;
                  else delete prayers[p];
                  return { prayers };
                })
              }
            />
          ))}
        </Card>
      </Section>

      {/* الأذكار والورد */}
      <Section title="أذكاري وورد القرآن">
        <Row gap={space.sm} style={{ alignItems: 'stretch', marginBottom: space.sm }}>
          <ToggleTile label="أذكار الصباح" icon="sun" on={day.adhkarMorning} onPress={() => update(d => ({ adhkarMorning: !d.adhkarMorning }))} />
          <ToggleTile label="أذكار المساء" icon="moon" on={day.adhkarEvening} onPress={() => update(d => ({ adhkarEvening: !d.adhkarEvening }))} />
        </Row>
        <Row gap={space.sm} style={{ marginBottom: space.sm }}>
          <Button kind="ghost" title="اقرأ أذكار الصباح" onPress={() => router.push('/adhkar/morning')} style={{ flex: 1, paddingVertical: 6 }} />
          <Button kind="ghost" title="اقرأ أذكار المساء" onPress={() => router.push('/adhkar/evening')} style={{ flex: 1, paddingVertical: 6 }} />
        </Row>
        <WirdCard />
        <Card style={{ marginTop: space.sm }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Row>
              <Icon name="quran" color={day.quranPages >= settings.quranGoalPages ? t.primary : t.muted} />
              <View>
                <AppText variant="label">صفحات اليوم</AppText>
                <AppText variant="caption">الهدف {pagesLabel(settings.quranGoalPages)}</AppText>
              </View>
            </Row>
            <Stepper value={day.quranPages} onChange={v => update({ quranPages: v })} suffix="ص" />
          </Row>
        </Card>
      </Section>
    </Screen>
  );
}
