import { router } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { EvidenceText } from '@/components/EvidenceText';
import { Icon } from '@/components/Icon';
import { PrayerRow, STATUS_LABELS, statusColors } from '@/components/PrayerRow';
import { AppText, Button, Card, Input, PressableScale, Row, Screen, Section, Stepper, ToggleTile } from '@/components/ui';
import { intentionById, intentionLabel, pickForDate, TEXTS } from '@/content';
import { useTodayPrayerTimes } from '@/lib/hooks';
import { PRAYER_NAMES } from '@/lib/prayerTimes';
import { dayScore, isActiveDay } from '@/lib/score';
import { PRAYER_KEYS } from '@/models/types';
import { useStore, useToday } from '@/storage/store';
import { radius, space, useTheme } from '@/theme';

/** عبارات رحيمة حسب النتيجة — بلا لوم */
function scoreMessage(score: number) {
  if (score >= 85) return 'يوم مبارك، الحمد لله. اسأل الله القبول.';
  if (score >= 60) return 'يوم طيب، وكل خطوة تُحسب لك.';
  if (score >= 30) return 'كل يوم فرصة جديدة، وبكرة أجمل بإذن الله.';
  return 'رحمة الله واسعة. ابدأ بخطوة صغيرة بكرة، والله يحب العمل الدائم ولو قلّ.';
}

export default function MizanScreen() {
  const t = useTheme();
  const { settings } = useStore();
  const { day, update, date } = useToday();
  const { times, now } = useTodayPrayerTimes();
  const [best, setBest] = useState(day.best ?? '');
  const [improve, setImprove] = useState(day.improve ?? '');
  useEffect(() => {
    setBest(day.best ?? '');
    setImprove(day.improve ?? '');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [date]);

  const score = dayScore(day, settings.quranGoalPages);
  const encouragement = pickForDate(TEXTS.encouragement, date);
  const dua = pickForDate(TEXTS.closingDuas, date);
  const unlogged = PRAYER_KEYS.filter(p => !day.prayers[p] && times[p] <= now);

  const finish = () => update({ best: best.trim() || undefined, improve: improve.trim() || undefined, reviewedAt: Date.now() });

  if (day.reviewedAt) {
    return (
      <Screen>
        <AppText variant="title">ميزان اليوم</AppText>
        <Card tone="primary" style={{ marginTop: space.lg, alignItems: 'center', paddingVertical: space.xxl }}>
          <Icon name="leaf" color={t.primary} size={34} />
          <AppText variant="heading" center style={{ marginTop: space.md }}>تقبّل الله منك</AppText>
          <AppText variant="caption" center style={{ marginTop: space.xs }}>{scoreMessage(score)}</AppText>
        </Card>
        <Card style={{ marginTop: space.lg }}>
          <AppText variant="caption" style={{ marginBottom: space.sm }}>اختم يومك بهذا الدعاء</AppText>
          <AppText variant="quote">{dua.text}</AppText>
          <AppText variant="caption" color={t.sand} style={{ marginTop: space.xs }}>{dua.source}</AppText>
        </Card>
        {day.best || day.improve ? (
          <Card style={{ marginTop: space.lg, gap: space.sm }}>
            {day.best ? <AppText><AppText weight="medium">أحسن شي اليوم: </AppText>{day.best}</AppText> : null}
            {day.improve ? <AppText><AppText weight="medium">بكرة أصلح: </AppText>{day.improve}</AppText> : null}
          </Card>
        ) : null}
        <Button kind="ghost" title="تعديل ميزان اليوم" onPress={() => update({ reviewedAt: undefined })} style={{ marginTop: space.lg }} />
      </Screen>
    );
  }

  return (
    <Screen>
      <AppText variant="title">ميزان اليوم</AppText>
      <AppText variant="caption" style={{ marginBottom: space.lg }}>حاسب نفسك برفق — دقيقة واحدة تكفي</AppText>

      {/* النتيجة */}
      <Card tone="primary" style={{ marginBottom: space.xl }}>
        <Row gap={space.lg}>
          <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: t.surface, alignItems: 'center', justifyContent: 'center' }}>
            {isActiveDay(day) ? <AppText variant="title" color={t.primary}>{score}</AppText> : <Icon name="leaf" color={t.primary} size={28} />}
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="label">{isActiveDay(day) ? 'نتيجة يومك' : 'ابدأ ميزانك'}</AppText>
            <AppText variant="caption">{isActiveDay(day) ? scoreMessage(score) : 'سجّل صلواتك وأذكارك تحت، وتظهر نتيجتك هنا.'}</AppText>
          </View>
        </Row>
      </Card>

      {/* الصلوات */}
      <Section title="الصلوات">
        <Card>
          <Row gap={6} style={{ flexWrap: 'wrap' }}>
            {PRAYER_KEYS.map(p => {
              const s = day.prayers[p];
              const c = s ? statusColors(s, t) : { bg: t.surfaceAlt, fg: t.muted };
              return (
                <View key={p} style={{ flex: 1, minWidth: 58, alignItems: 'center', paddingVertical: 8, borderRadius: radius.sm, backgroundColor: c.bg }}>
                  <AppText variant="caption" weight="medium" color={c.fg}>{PRAYER_NAMES[p]}</AppText>
                  <AppText variant="caption" color={c.fg} style={{ fontSize: 11 }}>{s ? STATUS_LABELS[s] : '—'}</AppText>
                </View>
              );
            })}
          </Row>
          {unlogged.length ? (
            <View style={{ marginTop: space.sm }}>
              <AppText variant="caption">ما سجلتها بعد:</AppText>
              {unlogged.map(p => (
                <PrayerRow key={p} prayer={p} status={day.prayers[p]} onChange={s => update(d => ({ prayers: s ? { ...d.prayers, [p]: s } : d.prayers }))} />
              ))}
            </View>
          ) : null}
        </Card>
      </Section>

      {/* الأذكار والقرآن */}
      <Section title="الأذكار والقرآن">
        <Row gap={space.sm} style={{ alignItems: 'stretch', marginBottom: space.sm }}>
          <ToggleTile label="أذكار الصباح" icon="sun" on={day.adhkarMorning} onPress={() => update(d => ({ adhkarMorning: !d.adhkarMorning }))} />
          <ToggleTile label="أذكار المساء" icon="moon" on={day.adhkarEvening} onPress={() => update(d => ({ adhkarEvening: !d.adhkarEvening }))} />
        </Row>
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <AppText variant="label">صفحات القرآن</AppText>
            <Stepper value={day.quranPages} onChange={v => update({ quranPages: v })} suffix="ص" />
          </Row>
        </Card>
      </Section>

      {/* النيات */}
      <Section title="نياتك — بأيها عملت؟">
        {day.intentions.length === 0 ? (
          <PressableScale onPress={() => router.push('/niyyah')}>
            <Card>
              <AppText variant="caption">ما سجلت نية اليوم. ما زال الوقت يسمح بنية لبقية اليوم ولنومك 🌙</AppText>
            </Card>
          </PressableScale>
        ) : (
          <Card style={{ paddingVertical: space.xs }}>
            {day.intentions.map((id, i) => {
              const on = day.fulfilled.includes(id);
              return (
                <PressableScale
                  key={id}
                  accessibilityRole="checkbox"
                  accessibilityState={{ checked: on }}
                  onPress={() => update(d => ({ fulfilled: on ? d.fulfilled.filter(f => f !== id) : [...d.fulfilled, id] }))}
                  style={{ flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md, borderTopWidth: i ? 0.5 : 0, borderColor: t.border }}
                >
                  <Icon name={intentionById(id)?.icon ?? 'sparkle'} color={on ? t.primary : t.muted} />
                  <AppText variant="label" style={{ flex: 1 }}>{intentionLabel(id, day.customIntention)}</AppText>
                  <View style={{ width: 26, height: 26, borderRadius: 13, borderWidth: 1.5, borderColor: on ? t.primary : t.border, backgroundColor: on ? t.primary : 'transparent', alignItems: 'center', justifyContent: 'center' }}>
                    {on ? <Icon name="check" size={15} color={t.onPrimary} strokeWidth={2.5} /> : null}
                  </View>
                </PressableScale>
              );
            })}
          </Card>
        )}
      </Section>

      {/* سؤالان */}
      <Section title="لحظة صدق">
        <View style={{ gap: space.md }}>
          <View>
            <AppText variant="caption" style={{ marginBottom: 6 }}>وش أحسن شي سويته اليوم؟</AppText>
            <Input value={best} onChangeText={setBest} placeholder="ولو كان بسيط…" maxLength={140} />
          </View>
          <View>
            <AppText variant="caption" style={{ marginBottom: 6 }}>وش تبي تصلحه بكرة؟</AppText>
            <Input value={improve} onChangeText={setImprove} placeholder="خطوة وحدة تكفي" maxLength={140} />
          </View>
        </View>
      </Section>

      <Card tone="sand" style={{ marginBottom: space.xl }}>
        <EvidenceText evidence={encouragement} />
      </Card>

      <Button title="ختمت يومي" icon="leaf" onPress={finish} />
    </Screen>
  );
}
