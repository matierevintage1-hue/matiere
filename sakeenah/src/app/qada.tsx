import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, Card, Row, Screen, Section, Stepper } from '@/components/ui';
import { tr } from '@/i18n';
import { gregorianDate, parseDayKey } from '@/lib/dates';
import { PRAYER_NAMES } from '@/lib/prayerTimes';
import { pendingQada, qadaMadeCount, qadaTotals } from '@/lib/qada';
import { PRAYER_KEYS, type PrayerKey } from '@/models/types';
import { useStore } from '@/storage/store';
import { radius, space, useTheme } from '@/theme';

export default function QadaScreen() {
  const t = useTheme();
  const { days, settings, updateDay, updateSettings } = useStore();
  const pending = pendingQada(days);
  const totals = qadaTotals(days, settings.qadaExtra);
  const all = PRAYER_KEYS.reduce((n, p) => n + totals[p], 0);
  const made = qadaMadeCount(days);

  const markMade = (date: string, p: PrayerKey) => updateDay(date, d => ({ qadaDone: [...(d.qadaDone ?? []), p] }));
  const setExtra = (p: PrayerKey, v: number) => updateSettings({ qadaExtra: { ...settings.qadaExtra, [p]: Math.max(0, v) } });

  return (
    <Screen title={tr('قضاء الفوائت', 'Make-up prayers')} back>
      <Card tone="primary">
        <AppText variant="heading">{all === 0 ? tr('لا فوائت عليك هنا، الحمد لله', 'Nothing to make up here, alhamdulillah') : tr(`عليك ${all} صلاة للقضاء`, `${all} prayers to make up`)}</AppText>
        <AppText variant="caption" style={{ marginTop: 4 }}>
          {tr('«من نسي صلاة أو نام عنها فكفارتها أن يصليها إذا ذكرها» — متفق عليه. خطوة خطوة، والله يحب التوّابين.', '“Whoever forgets a prayer or sleeps through it, its expiation is to pray it when he remembers.” — Al-Bukhari & Muslim. Step by step; Allah loves those who turn back to Him.')}
        </AppText>
        {made ? <AppText variant="caption" color={t.primary} style={{ marginTop: 4 }}>{tr(`قضيت ${made} صلاة حتى الآن، تقبّل الله`, `You have made up ${made} so far — may Allah accept`)}</AppText> : null}
      </Card>

      <Section title={tr('من سجلّك في التطبيق', 'From your log')}>
        {pending.length === 0 ? (
          <Card><AppText variant="caption">{tr('أي صلاة تسجلها «فاتت» تظهر هنا تلقائيًا.', 'Any prayer you log as “Missed” appears here automatically.')}</AppText></Card>
        ) : (
          <Card style={{ paddingVertical: space.xs }}>
            {pending.slice(0, 60).map((q, i) => (
              <Row key={`${q.date}-${q.prayer}`} style={[styles.row, i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: t.border }]}>
                <View style={{ flex: 1 }}>
                  <AppText variant="label">{PRAYER_NAMES[q.prayer]}</AppText>
                  <AppText variant="caption">{gregorianDate(parseDayKey(q.date))}</AppText>
                </View>
                <Pressable onPress={() => markMade(q.date, q.prayer)} accessibilityRole="button" style={[styles.made, { backgroundColor: t.primarySoft }]}>
                  <AppText variant="caption" color={t.primary} weight="medium">{tr('قضيتها', 'Made up')}</AppText>
                </Pressable>
              </Row>
            ))}
          </Card>
        )}
      </Section>

      <Section title={tr('فوائت قديمة', 'Older missed prayers')}>
        <Card style={{ gap: space.sm }}>
          <AppText variant="caption">{tr('إذا عليك فوائت من قبل استخدام التطبيق، أدخل عددها تقريبًا، وانقص منها كلما قضيت.', 'If you have missed prayers from before using the app, enter an estimate and reduce it as you make them up.')}</AppText>
          {PRAYER_KEYS.map(p => (
            <Row key={p} style={{ justifyContent: 'space-between' }}>
              <AppText variant="label">{PRAYER_NAMES[p]}</AppText>
              <Stepper value={settings.qadaExtra[p] ?? 0} max={99999} onChange={v => setExtra(p, v)} />
            </Row>
          ))}
          {PRAYER_KEYS.some(p => (settings.qadaExtra[p] ?? 0) > 0) ? (
            <Button kind="ghost" title={tr('قضيت يومًا كاملًا (٥ صلوات)', 'I made up a full day (5 prayers)')} onPress={() => updateSettings({ qadaExtra: Object.fromEntries(PRAYER_KEYS.map(p => [p, Math.max(0, (settings.qadaExtra[p] ?? 0) - 1)])) })} />
          ) : null}
        </Card>
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  row: { paddingVertical: space.sm, justifyContent: 'space-between' },
  made: { paddingHorizontal: space.md, paddingVertical: 6, borderRadius: radius.pill },
});
