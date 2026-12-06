import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, Card, Row, Screen, Section, Stepper } from '@/components/ui';
import { WirdCard } from '@/components/WirdCard';
import { arabicNumber, surah } from '@/content/quran';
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
    <Screen title="استكمال الورد" back>
      <WirdCard />

      <Card style={{ marginTop: space.md }}>
        <AppText variant="label">كيف يعمل؟</AppText>
        <AppText variant="caption" style={{ marginTop: 4 }}>
          اضغط «أكمل وردك» لتفتح المصحف حيث توقفت، وعند انتهائك اضغط على آخر آية قرأتها. تُحسب الصفحات تلقائيًا في ورد اليوم، ويبدأ وردك غدًا من بعدها.
        </AppText>
      </Card>

      <Section title="الهدف اليومي">
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <AppText variant="label">صفحات كل يوم</AppText>
              <AppText variant="caption">
                {settings.quranGoalPages > 0 ? `تختم تقريبًا كل ${arabicNumber(Math.ceil(TOTAL_PAGES / settings.quranGoalPages))} يومًا` : ''}
              </AppText>
            </View>
            <Stepper value={settings.quranGoalPages} min={1} max={60} onChange={v => updateSettings({ quranGoalPages: v })} suffix="ص" />
          </Row>
          <Row gap={6} style={{ marginTop: space.md, flexWrap: 'wrap' }}>
            {[{ v: 2, l: 'صفحتان' }, { v: 5, l: '٥ صفحات' }, { v: 10, l: 'نصف جزء' }, { v: 20, l: 'جزء (ختمة شهرية)' }].map(o => (
              <Pressable key={o.v} onPress={() => updateSettings({ quranGoalPages: o.v })}
                style={[styles.chip, { borderColor: settings.quranGoalPages === o.v ? t.primary : t.border, backgroundColor: settings.quranGoalPages === o.v ? t.primarySoft : t.surface }]}>
                <AppText variant="caption" color={settings.quranGoalPages === o.v ? t.primary : t.text}>{o.l}</AppText>
              </Pressable>
            ))}
          </Row>
        </Card>
      </Section>

      <Section title="ابدأ من جزء">
        <View style={styles.grid}>
          {Array.from({ length: 30 }, (_, i) => i + 1).map(j => {
            const on = j === currentJuz;
            return (
              <Pressable key={j} accessibilityLabel={`الجزء ${j}`} onPress={() => goTo(juzStart(j))}
                style={[styles.juz, { backgroundColor: on ? t.primary : t.surface, borderColor: on ? t.primary : t.border }]}>
                <AppText variant="label" color={on ? t.onPrimary : t.text}>{arabicNumber(j)}</AppText>
              </Pressable>
            );
          })}
        </View>
      </Section>

      <Section title="ابدأ من صفحة">
        <Card>
          <Row style={{ justifyContent: 'space-between' }}>
            <View style={{ flex: 1 }}>
              <AppText variant="label">الصفحة {arabicNumber(page)}</AppText>
              <AppText variant="caption">سورة {surah(pageStart(page).surah).name} · آية {arabicNumber(pageStart(page).ayah)}</AppText>
            </View>
            <Stepper value={page} min={1} max={TOTAL_PAGES} onChange={setPage} />
          </Row>
          <Row gap={6} style={{ marginTop: space.sm }}>
            {[-10, 10].map(d => (
              <Button key={d} kind="soft" title={d > 0 ? '+١٠' : '−١٠'} style={{ flex: 1, paddingVertical: 6 }} onPress={() => setPage(p => Math.min(TOTAL_PAGES, Math.max(1, p + d)))} />
            ))}
          </Row>
          <Button title="ابدأ من هذه الصفحة" style={{ marginTop: space.sm }} onPress={() => goTo(pageStart(page))} />
        </Card>
      </Section>

      <Section title="ختمة جديدة">
        {confirmReset ? (
          <Card>
            <AppText>سيعود موضع وردك إلى أول المصحف. يبقى عدد ختماتك وسجلّ أيامك كما هو.</AppText>
            <Row gap={space.sm} style={{ marginTop: space.md }}>
              <Button title="ابدأ من الفاتحة" style={{ flex: 1 }} onPress={() => { setConfirmReset(false); goTo({ surah: 1, ayah: 1 }); }} />
              <Button kind="soft" title="إلغاء" style={{ flex: 1 }} onPress={() => setConfirmReset(false)} />
            </Row>
          </Card>
        ) : (
          <Button kind="soft" title="ابدأ ختمة جديدة من الفاتحة" onPress={() => setConfirmReset(true)} />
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
