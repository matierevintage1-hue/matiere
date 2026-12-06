import { router } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { AppText, Card, PressableScale, Row } from '@/components/ui';
import { Icon } from '@/components/Icon';
import { Plant } from '@/components/Plant';
import { arabicNumber } from '@/content/quran';
import { tr } from '@/i18n';
import { allJamaah, nextToPlant, plantedCount } from '@/lib/garden';
import { PRAYER_NAMES } from '@/lib/prayerTimes';
import { useToday } from '@/storage/store';
import { space, useTheme } from '@/theme';

/** زرعة اليوم: تكبر مع كل صلاة */
export function PlantCard() {
  const t = useTheme();
  const { day } = useToday();
  const n = plantedCount(day);
  const next = nextToPlant(day);
  const msg =
    n === 5
      ? tr('أزهرت زرعتك اليوم، الحمد لله', 'Your plant bloomed today, alhamdulillah')
      : n === 0
        ? tr('كل صلاة تسقي زرعتك وتكبّرها', 'Every prayer waters your plant and helps it grow')
        : next
          ? tr(`صلاة ${PRAYER_NAMES[next]} تكبّرها أكثر`, `${PRAYER_NAMES[next]} will help it grow`)
          : tr('صلّ ما فاتك قضاءً وتابع غدًا بإذن الله', 'Make up what you missed and continue tomorrow');
  return (
    <PressableScale onPress={() => router.push('/garden')} accessibilityRole="button" style={{ marginBottom: space.md }}>
      <Card style={{ paddingVertical: space.md }}>
        <Row gap={space.md}>
          <Plant stage={n} size={64} sparkle={allJamaah(day)} />
          <View style={{ flex: 1, gap: 4 }}>
            <AppText variant="label">{tr('زرعتي اليوم', "Today's plant")}</AppText>
            <AppText variant="caption">{msg}</AppText>
            <Row gap={4} style={{ marginTop: 2 }}>
              {[0, 1, 2, 3, 4].map(i => (
                <View key={i} style={{ flex: 1, height: 5, borderRadius: 3, backgroundColor: i < n ? t.primary : t.surfaceAlt }} />
              ))}
              <AppText variant="caption" color={t.primary} weight="bold" style={{ marginStart: 6 }}>
                {arabicNumber(n)}/{arabicNumber(5)}
              </AppText>
            </Row>
          </View>
          <Icon name="chevron" color={t.muted} size={16} />
        </Row>
      </Card>
    </PressableScale>
  );
}
