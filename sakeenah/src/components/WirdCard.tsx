import { router } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { arabicNumber, surahName } from '@/content/quran';
import { pagesLabel, TOTAL_PAGES } from '@/lib/wird';
import { useWird } from '@/lib/useWird';
import { radius, space, useTheme } from '@/theme';
import { Icon } from './Icon';
import { AppText, Button, Card, PressableScale, Row } from './ui';

/** بطاقة «استكمال الورد»: من أين تبدأ اليوم وإلى أين، وتقدّم الختمة */
export function WirdCard({ compact }: { compact?: boolean }) {
  const t = useTheme();
  const { info, progress, khatmat, pagesToday, goal } = useWird();
  const pct = Math.round((progress / TOTAL_PAGES) * 100);
  const startName = surahName(info.start.surah);
  const endName = surahName(info.end.surah);
  const open = () => router.push({ pathname: '/surah/[id]', params: { id: String(info.start.surah), ayah: String(info.start.ayah), wird: '1' } });

  return (
    <Card tone="primary">
      <Row style={{ justifyContent: 'space-between', marginBottom: space.sm }}>
        <Row>
          <Icon name="quran" color={t.primary} />
          <AppText variant="label">{tr('استكمال الورد', 'Continue your wird')}</AppText>
        </Row>
        <PressableScale onPress={() => router.push('/wird')} accessibilityRole="button" accessibilityLabel={tr('تفاصيل الورد', 'Wird details')} hitSlop={8}>
          <AppText variant="caption" color={t.primary} weight="medium">{tr('التفاصيل', 'Details')}</AppText>
        </PressableScale>
      </Row>

      {info.done ? (
        <AppText style={{ marginBottom: space.sm }}>{tr(
            `أتممت وردك اليوم (${pagesLabel(pagesToday, arabicNumber)}). تقبّل الله، ويمكنك الاستزادة.`,
            `You completed today’s wird (${pagesLabel(pagesToday)}). May Allah accept it — feel free to read more.`,
          )}</AppText>
      ) : (
        <AppText style={{ marginBottom: space.sm }}>
          {isEn()
            ? `From ${startName} ${info.start.surah}:${info.start.ayah} to ${info.end.surah === info.start.surah ? '' : `${endName} `}${info.end.surah}:${info.end.ayah}`
            : `من سورة ${startName} آية ${arabicNumber(info.start.ayah)} إلى ${info.end.surah === info.start.surah ? '' : `سورة ${endName} `}آية ${arabicNumber(info.end.ayah)}`}
          {'\n'}<AppText variant="caption">{tr('المتبقي من ورد اليوم: ', 'Left for today: ')}{pagesLabel(info.remaining, arabicNumber)}</AppText>
        </AppText>
      )}

      <View style={[styles.track, { backgroundColor: t.surface }]}>
        <View style={[styles.fill, { width: `${Math.max(1, pct)}%`, backgroundColor: t.primary }]} />
      </View>
      <Row style={{ justifyContent: 'space-between', marginTop: 6, marginBottom: compact ? 0 : space.md }}>
        <AppText variant="caption">{tr(
            `الصفحة ${arabicNumber(info.startPage)} من ${arabicNumber(TOTAL_PAGES)} · أُنجز ${arabicNumber(pct)}٪ من الختمة`,
            `Page ${info.startPage} of ${TOTAL_PAGES} · ${pct}% of the khatma`,
          )}</AppText>
        <AppText variant="caption">{tr(`اليوم ${arabicNumber(pagesToday)} من ${arabicNumber(goal)}`, `Today ${pagesToday}/${goal}`)}{khatmat ? tr(` · ختمات ${arabicNumber(khatmat)}`, ` · ${khatmat} khatmas`) : ''}</AppText>
      </Row>
      {compact ? null : <Button title={info.done ? tr('استزد من القراءة', 'Read more') : tr('أكمل وردك', 'Continue reading')} onPress={open} />}
    </Card>
  );
}

const styles = StyleSheet.create({
  track: { height: 8, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: 8, borderRadius: radius.pill },
});
