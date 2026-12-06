import { router } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React from 'react';
import { View } from 'react-native';
import { Icon } from '@/components/Icon';
import { WirdCard } from '@/components/WirdCard';
import { pagesLabel } from '@/lib/wird';
import { PrayerRow } from '@/components/PrayerRow';
import { AppText, Button, Card, Hero, IconBadge, PressableScale, Row, Screen, Section, Stepper, ToggleTile } from '@/components/ui';
import { intentionById, intentionLabel } from '@/content';
import { placeLabel } from '@/content/cities';
import { durationText, formatTime, gregorianDate, hijriDate } from '@/lib/dates';
import { SeasonCards } from '@/components/SeasonCards';
import { pendingQada } from '@/lib/qada';
import { useTodayPrayerTimes } from '@/lib/hooks';
import { PRAYER_NAMES } from '@/lib/prayerTimes';
import { PRAYER_KEYS } from '@/models/types';
import { useStore, useToday } from '@/storage/store';
import { radius, softShadow, space, useTheme } from '@/theme';

function greeting(h: number) {
  if (h < 5) return tr('ليلة طيبة', 'Peaceful night');
  if (h < 12) return tr('صباح الخير', 'Good morning');
  if (h < 17) return tr('نهارك سعيد', 'Good afternoon');
  return tr('مساء الخير', 'Good evening');
}

const untilText = durationText;

export default function TodayScreen() {
  const t = useTheme();
  const { settings } = useStore();
  const { day, update } = useToday();
  const { times, next, now } = useTodayPrayerTimes();
  const afterIsha = now >= times.isha;

  return (
    <Screen>
      {/* الترويسة */}
      <Row style={{ justifyContent: 'space-between', marginBottom: space.xs }}>
        <AppText variant="caption" weight="medium" style={{ flex: 1 }}>{gregorianDate(now)} · {hijriDate(now)}</AppText>
        <QuickToggles />
      </Row>
      <AppText variant="title" style={{ marginBottom: space.md }}>{greeting(now.getHours())}</AppText>

      {next ? (
        <Hero style={{ marginBottom: space.lg }}>
          <Row style={{ justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <View style={{ flex: 1 }}>
              <AppText variant="caption" weight="medium" color="rgba(255,255,255,0.85)">{tr('الصلاة القادمة', 'Next prayer')}</AppText>
              <AppText variant="title" color="#FFFFFF" style={{ fontSize: 40, lineHeight: 54 }}>{PRAYER_NAMES[next]}</AppText>
            </View>
            <View style={{ backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: radius.pill, paddingHorizontal: 14, paddingVertical: 6 }}>
              <AppText variant="label" weight="bold" color="#FFFFFF">{formatTime(times[next])}</AppText>
            </View>
          </Row>
          <Row style={{ marginTop: space.sm }}>
            <Icon name="clock" size={16} color="#FFFFFF" />
            <AppText variant="label" color="#FFFFFF">
              {tr('بعد ', 'In ')}{untilText(times[next].getTime() - now.getTime())}
            </AppText>
            {settings.location?.label ? (
              <AppText variant="caption" color="rgba(255,255,255,0.85)" numberOfLines={1} style={{ flex: 1 }}>· {placeLabel(settings.location.label)}</AppText>
            ) : null}
          </Row>
        </Hero>
      ) : null}

      {!settings.location ? (
        <PressableScale onPress={() => router.push('/settings')} style={{ marginBottom: space.lg }}>
          <Card>
            <Row>
              <Icon name="location" color={t.sand} />
              <View style={{ flex: 1 }}>
                <AppText variant="label">{tr('حدّد مدينتك', 'Set your city')}</AppText>
                <AppText variant="caption">{tr('المواقيت الحالية لمكة المكرمة', 'Times currently shown for Makkah')}</AppText>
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
                <AppText variant="label">{tr('حان وقت الميزان', 'Time for your Mizan')}</AppText>
                <AppText variant="caption">{tr('دقيقة مع نفسك قبل النوم', 'A minute with yourself before sleep')}</AppText>
              </View>
              <Icon name="chevron" color={t.muted} size={18} />
            </Row>
          </Card>
        </PressableScale>
      ) : null}

      <SeasonCards />

      {/* اختصارات */}
      <Row gap={space.sm} style={{ marginBottom: space.xl }}>
        {[
          { icon: 'compass', label: tr('القبلة', 'Qibla'), href: '/qibla' },
          { icon: 'mosque', label: tr('المساجد', 'Mosques'), href: '/mosques' },
          { icon: 'beads', label: tr('السبحة', 'Tasbeeh'), href: '/tasbeeh' },
          { icon: 'quran', label: tr('القرآن', 'Quran'), href: '/quran' },
        ].map(x => (
          <PressableScale
            key={x.href}
            onPress={() => router.push(x.href as never)}
            accessibilityRole="button"
            style={[{ flex: 1, alignItems: 'center', gap: 6, paddingVertical: space.md, borderRadius: radius.lg, backgroundColor: t.surface }, softShadow(t)]}
          >
            <IconBadge name={x.icon} size={42} />
            <AppText variant="caption" weight="medium">{x.label}</AppText>
          </PressableScale>
        ))}
      </Row>

      {/* النية */}
      <Section title={tr('نيتي اليوم', 'My intentions today')} action={day.intentions.length ? <Button kind="ghost" title={tr('تعديل', 'Edit')} onPress={() => router.push('/niyyah')} style={{ paddingVertical: 4 }} /> : undefined}>
        {day.intentions.length === 0 ? (
          <PressableScale onPress={() => router.push('/niyyah')}>
            <Card tone="primary">
              <Row gap={space.md}>
                <View style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: t.surface, alignItems: 'center', justifyContent: 'center' }}>
                  <Icon name="leaf" color={t.primary} />
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="heading">{tr('وش نيتك اليوم؟', 'What is your intention today?')}</AppText>
                  <AppText variant="caption">{tr('اختر نياتك في أقل من ٣٠ ثانية', 'Choose your intentions in under 30 seconds')}</AppText>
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
      <Section title={tr('صلواتي', 'My prayers')}>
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

      <QadaHifzRow />

      {/* الأذكار والورد */}
      <Section title={tr('أذكاري وورد القرآن', 'Adhkar & Quran')}>
        <Row gap={space.sm} style={{ alignItems: 'stretch', marginBottom: space.sm }}>
          <ToggleTile label={tr('أذكار الصباح', 'Morning adhkar')} icon="sun" on={day.adhkarMorning} onPress={() => update(d => ({ adhkarMorning: !d.adhkarMorning }))} />
          <ToggleTile label={tr('أذكار المساء', 'Evening adhkar')} icon="moon" on={day.adhkarEvening} onPress={() => update(d => ({ adhkarEvening: !d.adhkarEvening }))} />
        </Row>
        <Row gap={space.sm} style={{ marginBottom: space.sm }}>
          <Button kind="ghost" title={tr('اقرأ أذكار الصباح', 'Read morning adhkar')} onPress={() => router.push('/adhkar/morning')} style={{ flex: 1, paddingVertical: 6 }} />
          <Button kind="ghost" title={tr('اقرأ أذكار المساء', 'Read evening adhkar')} onPress={() => router.push('/adhkar/evening')} style={{ flex: 1, paddingVertical: 6 }} />
        </Row>
        <WirdCard />
        <Card style={{ marginTop: space.sm }}>
          <Row style={{ justifyContent: 'space-between' }}>
            <Row>
              <Icon name="quran" color={day.quranPages >= settings.quranGoalPages ? t.primary : t.muted} />
              <View>
                <AppText variant="label">{tr('صفحات اليوم', 'Pages today')}</AppText>
                <AppText variant="caption">{tr('الهدف', 'Goal')} {pagesLabel(settings.quranGoalPages)}</AppText>
              </View>
            </Row>
            <Stepper value={day.quranPages} onChange={v => update({ quranPages: v })} suffix={tr('ص', 'p')} />
          </Row>
        </Card>
      </Section>
    </Screen>
  );
}

/** تبديل سريع: فاتح/داكن واللغة */
function QuickToggles() {
  const t = useTheme();
  const { settings, updateSettings } = useStore();
  const btn = { width: 36, height: 36, borderRadius: 18, alignItems: 'center' as const, justifyContent: 'center' as const, backgroundColor: t.surface, ...softShadow(t) };
  return (
    <Row gap={6}>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={t.scheme === 'dark' ? tr('الوضع الفاتح', 'Light mode') : tr('الوضع الداكن', 'Dark mode')}
        onPress={() => updateSettings({ theme: t.scheme === 'dark' ? 'light' : 'dark' })}
        style={btn}
      >
        <Icon name={t.scheme === 'dark' ? 'sun' : 'moon'} size={18} color={t.primary} />
      </PressableScale>
      <PressableScale
        accessibilityRole="button"
        accessibilityLabel={tr('English', 'العربية')}
        onPress={() => updateSettings({ lang: settings.lang === 'en' ? 'ar' : 'en' })}
        style={btn}
      >
        <AppText variant="caption" weight="bold" color={t.primary}>{isEn() ? 'ع' : 'EN'}</AppText>
      </PressableScale>
    </Row>
  );
}

/** تنبيه لطيف: فوائت للقضاء أو مقاطع حان وقت مراجعتها */
function QadaHifzRow() {
  const t = useTheme();
  const { days, settings, today } = useStore();
  const qada = pendingQada(days).length + PRAYER_KEYS.reduce((n, p) => n + (settings.qadaExtra[p] ?? 0), 0);
  const due = (settings.hifz ?? []).filter(h => h.due <= today).length;
  if (!qada && !due) return null;
  return (
    <Row gap={space.sm} style={{ marginTop: -space.md, marginBottom: space.xl }}>
      {due ? (
        <PressableScale onPress={() => router.push('/hifz')} style={{ flex: 1 }}>
          <Card tone="primary" style={{ paddingVertical: space.sm }}>
            <AppText variant="label" color={t.primary}>{tr(`مراجعة الحفظ: ${due}`, `Hifz review: ${due}`)}</AppText>
            <AppText variant="caption">{tr('حان وقت مراجعتها', 'Due for review')}</AppText>
          </Card>
        </PressableScale>
      ) : null}
      {qada ? (
        <PressableScale onPress={() => router.push('/qada')} style={{ flex: 1 }}>
          <Card style={{ paddingVertical: space.sm }}>
            <AppText variant="label">{tr(`قضاء: ${qada}`, `Make-up: ${qada}`)}</AppText>
            <AppText variant="caption">{tr('خطوة خطوة', 'Step by step')}</AppText>
          </Card>
        </PressableScale>
      ) : null}
    </Row>
  );
}
