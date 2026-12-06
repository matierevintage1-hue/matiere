import { router } from 'expo-router';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { arabicNumber, surah } from '@/content/quran';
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
  const startName = surah(info.start.surah).name;
  const endName = surah(info.end.surah).name;
  const open = () => router.push({ pathname: '/surah/[id]', params: { id: String(info.start.surah), ayah: String(info.start.ayah), wird: '1' } });

  return (
    <Card tone="primary">
      <Row style={{ justifyContent: 'space-between', marginBottom: space.sm }}>
        <Row>
          <Icon name="quran" color={t.primary} />
          <AppText variant="label">استكمال الورد</AppText>
        </Row>
        <PressableScale onPress={() => router.push('/wird')} accessibilityRole="button" accessibilityLabel="تفاصيل الورد" hitSlop={8}>
          <AppText variant="caption" color={t.primary} weight="medium">التفاصيل</AppText>
        </PressableScale>
      </Row>

      {info.done ? (
        <AppText style={{ marginBottom: space.sm }}>أتممت وردك اليوم ({pagesLabel(pagesToday, arabicNumber)}). تقبّل الله، ويمكنك الاستزادة.</AppText>
      ) : (
        <AppText style={{ marginBottom: space.sm }}>
          من سورة {startName} آية {arabicNumber(info.start.ayah)}
          {' '}إلى {info.end.surah === info.start.surah ? '' : `سورة ${endName} `}آية {arabicNumber(info.end.ayah)}
          {'\n'}<AppText variant="caption">المتبقي من ورد اليوم: {pagesLabel(info.remaining, arabicNumber)}</AppText>
        </AppText>
      )}

      <View style={[styles.track, { backgroundColor: t.surface }]}>
        <View style={[styles.fill, { width: `${Math.max(1, pct)}%`, backgroundColor: t.primary }]} />
      </View>
      <Row style={{ justifyContent: 'space-between', marginTop: 6, marginBottom: compact ? 0 : space.md }}>
        <AppText variant="caption">الصفحة {arabicNumber(info.startPage)} من {arabicNumber(TOTAL_PAGES)} · أُنجز {arabicNumber(pct)}٪ من الختمة</AppText>
        <AppText variant="caption">اليوم {arabicNumber(pagesToday)} من {arabicNumber(goal)}{khatmat ? ` · ختمات ${arabicNumber(khatmat)}` : ''}</AppText>
      </Row>
      {compact ? null : <Button title={info.done ? 'استزد من القراءة' : 'أكمل وردك'} onPress={open} />}
    </Card>
  );
}

const styles = StyleSheet.create({
  track: { height: 8, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: 8, borderRadius: radius.pill },
});
