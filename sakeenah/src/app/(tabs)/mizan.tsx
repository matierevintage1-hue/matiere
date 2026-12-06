import { router } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React, { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';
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
  if (score >= 85) return tr('يوم مبارك، الحمد لله. اسأل الله القبول.', 'A blessed day, alhamdulillah. Ask Allah to accept it.');
  if (score >= 60) return tr('يوم طيب، وكل خطوة تُحسب لك.', 'A good day — every step counts for you.');
  if (score >= 30) return tr('كل يوم فرصة جديدة، وبكرة أجمل بإذن الله.', 'Every day is a new chance, and tomorrow will be better, in sha Allah.');
  return tr('رحمة الله واسعة. ابدأ بخطوة صغيرة بكرة، والله يحب العمل الدائم ولو قلّ.', 'Allah’s mercy is vast. Start with one small step tomorrow — Allah loves deeds that last, even if small.');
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
        <AppText variant="title">{tr('ميزان اليوم', 'Today’s Mizan')}</AppText>
        <Card tone="primary" style={{ marginTop: space.lg, alignItems: 'center', paddingVertical: space.xxl }}>
          <Icon name="leaf" color={t.primary} size={34} />
          <AppText variant="heading" center style={{ marginTop: space.md }}>{tr('تقبّل الله منك', 'May Allah accept it from you')}</AppText>
          <AppText variant="caption" center style={{ marginTop: space.xs }}>{scoreMessage(score)}</AppText>
        </Card>
        <Card style={{ marginTop: space.lg }}>
          <AppText variant="caption" style={{ marginBottom: space.sm }}>{tr('اختم يومك بهذا الدعاء', 'Close your day with this du‘a')}</AppText>
          <AppText variant="quote" style={{ writingDirection: 'rtl', textAlign: isEn() ? 'right' : undefined }}>{dua.text}</AppText>
          {dua.meaning ? <AppText variant="caption" style={{ fontStyle: 'italic', marginTop: 4 }}>{dua.meaning}</AppText> : null}
          <AppText variant="caption" color={t.sand} style={{ marginTop: space.xs }}>{dua.source}</AppText>
        </Card>
        {day.best || day.improve ? (
          <Card style={{ marginTop: space.lg, gap: space.sm }}>
            {day.best ? <AppText><AppText weight="medium">{tr('أحسن شي اليوم: ', 'Best thing today: ')}</AppText>{day.best}</AppText> : null}
            {day.improve ? <AppText><AppText weight="medium">{tr('بكرة أصلح: ', 'Tomorrow I’ll fix: ')}</AppText>{day.improve}</AppText> : null}
          </Card>
        ) : null}
        <Button kind="ghost" title={tr('تعديل ميزان اليوم', 'Edit today’s Mizan')} onPress={() => update({ reviewedAt: undefined })} style={{ marginTop: space.lg }} />
      </Screen>
    );
  }

  return (
    <Screen>
      <AppText variant="title">{tr('ميزان اليوم', 'Today’s Mizan')}</AppText>
      <AppText variant="caption" style={{ marginBottom: space.lg }}>{tr('حاسب نفسك برفق — دقيقة واحدة تكفي', 'Reflect gently — one minute is enough')}</AppText>

      {/* النتيجة */}
      <Card tone="primary" style={{ marginBottom: space.xl }}>
        <Row gap={space.lg}>
          <View style={{ width: 72, height: 72, borderRadius: 36, backgroundColor: t.surface, alignItems: 'center', justifyContent: 'center' }}>
            {isActiveDay(day) ? <AppText variant="title" color={t.primary}>{score}</AppText> : <Icon name="leaf" color={t.primary} size={28} />}
          </View>
          <View style={{ flex: 1 }}>
            <AppText variant="label">{isActiveDay(day) ? tr('نتيجة يومك', 'Your day’s score') : tr('ابدأ ميزانك', 'Start your Mizan')}</AppText>
            <AppText variant="caption">{isActiveDay(day) ? scoreMessage(score) : tr('سجّل صلواتك وأذكارك تحت، وتظهر نتيجتك هنا.', 'Log your prayers and adhkar below and your score appears here.')}</AppText>
          </View>
        </Row>
      </Card>

      {/* الصلوات */}
      <Section title={tr('الصلوات', 'Prayers')}>
        <Card style={{ padding: space.md }}>
          <Row gap={5}>
            {PRAYER_KEYS.map(p => {
              const s = day.prayers[p];
              const c = s ? statusColors(s, t) : { bg: t.surfaceAlt, fg: t.muted };
              return (
                <View key={p} style={{ flex: 1, minWidth: 0, alignItems: 'center', paddingVertical: 10, borderRadius: radius.sm, backgroundColor: c.bg }}>
                  <AppText variant="caption" weight="medium" color={c.fg}>{PRAYER_NAMES[p]}</AppText>
                  <AppText variant="caption" color={c.fg} style={{ fontSize: 11 }}>{s ? STATUS_LABELS[s] : '—'}</AppText>
                </View>
              );
            })}
          </Row>
          {unlogged.length ? (
            <View style={{ marginTop: space.sm }}>
              <AppText variant="caption">{tr('ما سجلتها بعد:', 'Not logged yet:')}</AppText>
              {unlogged.map(p => (
                <PrayerRow key={p} prayer={p} status={day.prayers[p]} onChange={s => update(d => ({ prayers: s ? { ...d.prayers, [p]: s } : d.prayers }))} />
              ))}
            </View>
          ) : null}
          {PRAYER_KEYS.some(p => day.prayers[p] === 'missed') ? (
            <Pressable onPress={() => router.push('/qada')} accessibilityRole="button" style={{ marginTop: space.sm }}>
              <AppText variant="caption" color={t.primary}>
                {tr('ما فات يُقضى — أُضيفت لقائمة القضاء ←', 'What was missed can be made up — added to your make-up list →')}
              </AppText>
            </Pressable>
          ) : null}
        </Card>
      </Section>

      {/* الأذكار والقرآن */}
      <Section title={tr('الأذكار والقرآن', 'Adhkar & Quran')}>
        <Row gap={space.sm} style={{ alignItems: 'stretch', marginBottom: space.sm }}>
          <ToggleTile label={tr('أذكار الصباح', 'Morning adhkar')} icon="sun" on={day.adhkarMorning} onPress={() => update(d => ({ adhkarMorning: !d.adhkarMorning }))} />
          <ToggleTile label={tr('أذكار المساء', 'Evening adhkar')} icon="moon" on={day.adhkarEvening} onPress={() => update(d => ({ adhkarEvening: !d.adhkarEvening }))} />
        </Row>
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <AppText variant="label">{tr('صفحات القرآن', 'Quran pages')}</AppText>
            <Stepper value={day.quranPages} onChange={v => update({ quranPages: v })} suffix={tr('ص', 'p')} />
          </Row>
        </Card>
      </Section>

      {/* النيات */}
      <Section title={tr('نياتك — بأيها عملت؟', 'Your intentions — which did you act on?')}>
        {day.intentions.length === 0 ? (
          <PressableScale onPress={() => router.push('/niyyah')}>
            <Card>
              <AppText variant="caption">{tr('ما سجلت نية اليوم. ما زال الوقت يسمح بنية لبقية اليوم ولنومك 🌙', 'No intention logged today. There is still time to make one for the rest of your day and your sleep 🌙')}</AppText>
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
      <Section title={tr('لحظة صدق', 'A moment of honesty')}>
        <View style={{ gap: space.md }}>
          <View>
            <AppText variant="caption" style={{ marginBottom: 6 }}>{tr('وش أحسن شي سويته اليوم؟', 'What was the best thing you did today?')}</AppText>
            <Input value={best} onChangeText={setBest} placeholder={tr('ولو كان بسيط…', 'Even if it was small…')} maxLength={140} />
          </View>
          <View>
            <AppText variant="caption" style={{ marginBottom: 6 }}>{tr('وش تبي تصلحه بكرة؟', 'What would you like to improve tomorrow?')}</AppText>
            <Input value={improve} onChangeText={setImprove} placeholder={tr('خطوة وحدة تكفي', 'One step is enough')} maxLength={140} />
          </View>
        </View>
      </Section>

      <Card tone="sand" style={{ marginBottom: space.xl }}>
        <EvidenceText evidence={encouragement} />
      </Card>

      <Button title={tr('ختمت يومي', 'Close my day')} icon="leaf" onPress={finish} />
    </Screen>
  );
}
