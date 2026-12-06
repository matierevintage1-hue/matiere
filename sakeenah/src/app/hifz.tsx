import { router } from 'expo-router';
import React, { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppText, Button, Card, Row, Screen, Section, Stepper } from '@/components/ui';
import { arabicNumber, surah, surahTitle } from '@/content/quran';
import { tr } from '@/i18n';
import { gregorianDate, parseDayKey } from '@/lib/dates';
import { INTERVALS, isDue, newHifz, review } from '@/lib/hifz';
import type { HifzItem } from '@/models/types';
import { useStore } from '@/storage/store';
import { radius, space, useTheme } from '@/theme';

export default function HifzScreen() {
  const t = useTheme();
  const { settings, updateSettings, today } = useStore();
  const items = settings.hifz ?? [];
  const due = items.filter(i => isDue(i, today));
  const later = items.filter(i => !isDue(i, today)).sort((a, b) => a.due.localeCompare(b.due));

  const [adding, setAdding] = useState(items.length === 0);
  const [s, setS] = useState(settings.lastRead?.surah ?? 114);
  const count = surah(s).total_verses;
  const [from, setFrom] = useState(1);
  const [to, setTo] = useState(count);

  const save = (list: HifzItem[]) => updateSettings({ hifz: list });
  const pickSurah = (v: number) => {
    setS(v);
    setFrom(1);
    setTo(surah(v).total_verses);
  };
  const add = () => {
    save([...items, newHifz(s, Math.min(from, to), Math.max(from, to), today)]);
    setAdding(false);
  };
  const open = (i: HifzItem) => router.push({ pathname: '/surah/[id]', params: { id: String(i.surah), ayah: String(i.from), hl: `${i.from}-${i.to}` } });
  const range = (i: HifzItem) => `${surahTitle(i.surah)} · ${tr('الآيات', 'verses')} ${arabicNumber(i.from)}–${arabicNumber(i.to)}`;

  const ItemCard = ({ i, active }: { i: HifzItem; active: boolean }) => (
    <Card tone={active ? 'primary' : 'surface'}>
      <Pressable onPress={() => open(i)} accessibilityRole="button">
        <AppText variant="label">{range(i)}</AppText>
        <AppText variant="caption">
          {active
            ? tr(`المستوى ${i.level + 1} من ${INTERVALS.length} · اضغط لفتح المقطع`, `Level ${i.level + 1} of ${INTERVALS.length} · tap to open`)
            : tr(`المراجعة القادمة: ${gregorianDate(parseDayKey(i.due))}`, `Next review: ${gregorianDate(parseDayKey(i.due))}`)}
        </AppText>
      </Pressable>
      {active ? (
        <Row gap={space.sm} style={{ marginTop: space.sm }}>
          <Button title={tr('أتقنتها', 'Got it')} style={{ flex: 1, paddingVertical: 8 }} onPress={() => save(items.map(x => (x.id === i.id ? review(x, true, today) : x)))} />
          <Button kind="soft" title={tr('أحتاج أراجعها', 'Needs work')} style={{ flex: 1, paddingVertical: 8 }} onPress={() => save(items.map(x => (x.id === i.id ? review(x, false, today) : x)))} />
        </Row>
      ) : (
        <Pressable onPress={() => save(items.filter(x => x.id !== i.id))} accessibilityRole="button" hitSlop={8} style={{ alignSelf: 'flex-start', marginTop: 6 }}>
          <AppText variant="caption" color={t.muted}>{tr('حذف', 'Remove')}</AppText>
        </Pressable>
      )}
    </Card>
  );

  return (
    <Screen title={tr('الحفظ والمراجعة', 'Memorization & review')} back>
      <Card tone="sand">
        <AppText variant="caption">
          {tr(
            'أضف المقطع اللي تحفظه، وراجعه لما يحين وقته. كل ما أتقنته تطول المدة حتى مراجعته التالية (يوم، يومين، ٤ أيام، أسبوع…)، وإذا تعثرت يرجع للمراجعة اليومية.',
            'Add the passage you are memorizing and review it when due. Each time you get it right the gap grows (1 day, 2, 4, a week…); if you stumble it returns to daily review.',
          )}
        </AppText>
      </Card>

      <Section title={tr(`للمراجعة اليوم (${due.length})`, `Due today (${due.length})`)}>
        {due.length ? <View style={{ gap: space.sm }}>{due.map(i => <ItemCard key={i.id} i={i} active />)}</View> : <Card><AppText variant="caption">{items.length ? tr('ما عليك مراجعة اليوم، بارك الله فيك.', 'Nothing due today — well done.') : tr('ابدأ بإضافة أول مقطع تحفظه.', 'Start by adding your first passage.')}</AppText></Card>}
      </Section>

      {later.length ? (
        <Section title={tr('محفوظاتك', 'Your passages')}>
          <View style={{ gap: space.sm }}>{later.map(i => <ItemCard key={i.id} i={i} active={false} />)}</View>
        </Section>
      ) : null}

      <Section title={tr('إضافة مقطع', 'Add a passage')}>
        {adding ? (
          <Card style={{ gap: space.md }}>
            <Row style={{ justifyContent: 'space-between' }}>
              <View style={{ flex: 1 }}>
                <AppText variant="caption">{tr('السورة', 'Surah')}</AppText>
                <AppText variant="label">{surahTitle(s)}</AppText>
              </View>
              <Stepper value={s} min={1} max={114} onChange={pickSurah} />
            </Row>
            <Row gap={6} style={{ flexWrap: 'wrap' }}>
              {[1, 18, 36, 67, 78, 112].map(n => (
                <Pressable key={n} onPress={() => pickSurah(n)} style={[styles.chip, { borderColor: s === n ? t.primary : t.border, backgroundColor: s === n ? t.primarySoft : 'transparent' }]}>
                  <AppText variant="caption" color={s === n ? t.primary : t.text}>{surahTitle(n)}</AppText>
                </Pressable>
              ))}
            </Row>
            <Row style={{ justifyContent: 'space-between' }}>
              <AppText variant="label">{tr('من آية', 'From verse')}</AppText>
              <Stepper value={from} min={1} max={count} onChange={setFrom} />
            </Row>
            <Row style={{ justifyContent: 'space-between' }}>
              <AppText variant="label">{tr('إلى آية', 'To verse')}</AppText>
              <Stepper value={to} min={1} max={count} onChange={setTo} />
            </Row>
            <Button title={tr('أضف للحفظ', 'Add to memorization')} onPress={add} />
          </Card>
        ) : (
          <Button kind="soft" icon="plus" title={tr('إضافة مقطع جديد', 'Add a new passage')} onPress={() => setAdding(true)} />
        )}
      </Section>
    </Screen>
  );
}

const styles = StyleSheet.create({
  chip: { paddingHorizontal: space.md, paddingVertical: 6, borderRadius: radius.pill, borderWidth: 1 },
});
