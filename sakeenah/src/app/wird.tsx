import { router } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, Card, Row, Screen, Section, Stepper } from '@/components/ui';
import { WirdCard } from '@/components/WirdCard';
import { arabicNumber, surahTitle } from '@/content/quran';
import { useWird } from '@/lib/useWird';
import { juzOf, juzStart, pageStart, TOTAL_PAGES } from '@/lib/wird';
import { useStore } from '@/storage/store';
import { radius, space, useTheme } from '@/theme';

export default function WirdScreen() {
  const t = useTheme();
  const { settings, updateSettings } = useStore();
  const { info, jumpTo } = useWird();
  const currentJuz = juzOf(info.start);
  const [page, setPage] = useState(info.startPage);
  const [confirmReset, setConfirmReset] = useState(false);

  const goTo = (pos: { surah: number; ayah: number }) => {
    jumpTo(pos);
    router.push({ pathname: '/surah/[id]', params: { id: String(pos.surah), ayah: String(pos.ayah), wird: '1' } });
  };

  return (
    <Screen title={tr('استكمال الورد', 'Continue your wird')} back>
      <WirdCard />

      <Card style={{ marginTop: space.md }}>
        <AppText variant="label">{tr('كيف يعمل؟', 'How it works')}</AppText>
        <AppText variant="caption" style={{ marginTop: 4 }}>
          {tr(
            'اضغط «أكمل وردك» لتفتح المصحف حيث توقفت، وعند انتهائك اضغط على آخر آية قرأتها. تُحسب الصفحات تلقائيًا في ورد اليوم، ويبدأ وردك غدًا من بعدها.',
            'Tap “Continue reading” to open the mushaf where you stopped. When you finish, tap the last verse you read. Pages are counted toward today’s wird automatically, and tomorrow starts right after it.',
          )}
        </AppText>
      </Card>

      <Section title={tr('الهدف اليومي', 'Daily goal')}>
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <AppText variant="label">{tr('صفحات كل يوم', 'Pages per day')}</AppText>
              <AppText variant="caption">
                {settings.quranGoalPages > 0 ? tr(`تختم تقريبًا كل ${arabicNumber(Math.ceil(TOTAL_PAGES / settings.quranGoalPages))} يومًا`, `About one khatma every ${Math.ceil(TOTAL_PAGES / settings.quranGoalPages)} days`) : ''}
              </AppText>
            </View>
            <Stepper value={settings.quranGoalPages} min={1} max={60} onChange={v => updateSettings({ quranGoalPages: v })} suffix={tr('ص', 'p')} />
          </Row>
          <Row gap={6} style={{ marginTop: space.md, flexWrap: 'wrap' }}>
            {[{ v: 2, l: tr('صفحتان', '2 pages') }, { v: 5, l: tr('٥ صفحات', '5 pages') }, { v: 10, l: tr('نصف جزء', 'Half a juz') }, { v: 20, l: tr('جزء (ختمة شهرية)', '1 juz (monthly khatma)') }].map(o => (
              <Pressable key={o.v} onPress={() => updateSettings({ quranGoalPages: o.v })}
                style={[styles.chip, { borderColor: settings.quranGoalPages === o.v ? t.primary : t.border, backgroundColor: settings.quranGoalPages === o.v ? t.primarySoft : t.surface }]}>
                <AppText variant="caption" color={settings.quranGoalPages === o.v ? t.primary : t.text}>{o.l}</AppText>
              </Pressable>
            ))}
          </Row>
        </Card>
      </Section>

      <Section title={tr('ابدأ من جزء', 'Start from a juz')}>
        <View style={styles.grid}>
          {Array.from({ length: 30 }, (_, i) => i + 1).map(j => {
            const on = j === currentJuz;
            return (
              <Pressable key={j} accessibilityLabel={tr(`الجزء ${j}`, `Juz ${j}`)} onPress={() => goTo(juzStart(j))}
                style={[styles.juz, { backgroundColor: on ? t.primary : t.surface, borderColor: on ? t.primary : t.border }]}>
                <AppText variant="label" color={on ? t.onPrimary : t.text}>{arabicNumber(j)}</AppText>
              </Pressable>
            );
          })}
        </View>
      </Section>

      <Section title={tr('ابدأ من صفحة', 'Start from a page')}>
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <AppText variant="label">{tr('الصفحة', 'Page')} {arabicNumber(page)}</AppText>
              <AppText variant="caption">{surahTitle(pageStart(page).surah)} · {tr('آية', 'verse')} {arabicNumber(pageStart(page).ayah)}</AppText>
            </View>
            <Stepper value={page} min={1} max={TOTAL_PAGES} onChange={setPage} />
          </Row>
          <Row gap={6} style={{ marginTop: space.sm }}>
            {[-10, 10].map(d => (
              <Button key={d} kind="soft" title={d > 0 ? tr('+١٠', '+10') : tr('−١٠', '−10')} style={{ flex: 1, paddingVertical: 6 }} onPress={() => setPage(p => Math.min(TOTAL_PAGES, Math.max(1, p + d)))} />
            ))}
          </Row>
          <Button title={tr('ابدأ من هذه الصفحة', 'Start from this page')} style={{ marginTop: space.sm }} onPress={() => goTo(pageStart(page))} />
        </Card>
      </Section>

      <Section title={tr('ختمة جديدة', 'New khatma')}>
        {confirmReset ? (
          <Card>
            <AppText>{tr('سيعود موضع وردك إلى أول المصحف. يبقى عدد ختماتك وسجلّ أيامك كما هو.', 'Your place will return to the start of the mushaf. Your khatma count and daily history stay as they are.')}</AppText>
            <Row gap={space.sm} style={{ marginTop: space.md }}>
              <Button title={tr('ابدأ من الفاتحة', 'Start from Al-Fatihah')} style={{ flex: 1 }} onPress={() => { setConfirmReset(false); goTo({ surah: 1, ayah: 1 }); }} />
              <Button kind="soft" title={tr('إلغاء', 'Cancel')} style={{ flex: 1 }} onPress={() => setConfirmReset(false)} />
            </Row>
          </Card>
        ) : (
          <Button kind="soft" title={tr('ابدأ ختمة جديدة من الفاتحة', 'Start a new khatma from Al-Fatihah')} onPress={() => setConfirmReset(true)} />
        )}
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chip: { paddingHorizontal: space.md, paddingVertical: 6, borderRadius: radius.pill, borderWidth: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  juz: { width: '17.6%', aspectRatio: 1.25, borderRadius: radius.md, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
