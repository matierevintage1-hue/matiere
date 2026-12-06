import React, { useMemo } from 'react';
import { View } from 'react-native';
import { AppText, Card, Row, Screen, Section } from '@/components/ui';
import { Plant } from '@/components/Plant';
import { arabicNumber } from '@/content/quran';
import { tr } from '@/i18n';
import { addDays, dayKey, parseDayKey } from '@/lib/dates';
import { allJamaah, plantedCount } from '@/lib/garden';
import { useStore } from '@/storage/store';
import { radius, space, useTheme } from '@/theme';

const DAYS = 28;

export default function GardenScreen() {
  const t = useTheme();
  const { days, today } = useStore();
  const list = useMemo(() => {
    const end = parseDayKey(today);
    return Array.from({ length: DAYS }, (_, i) => {
      const d = addDays(end, i - (DAYS - 1));
      const k = dayKey(d);
      return { k, d, n: plantedCount(days[k]), sparkle: allJamaah(days[k]) };
    });
  }, [days, today]);
  const planted = list.reduce((s, x) => s + x.n, 0);
  const blooms = list.filter(x => x.n === 5).length;
  const todayN = list[list.length - 1].n;

  return (
    <Screen title={tr('حديقتي', 'My garden')} back>
      <Card tone="primary" style={{ alignItems: 'center', paddingVertical: space.xl, backgroundColor: t.primarySoft }}>
        <Plant stage={todayN} size={120} sparkle={list[list.length - 1].sparkle} />
        <AppText variant="heading" style={{ marginTop: space.sm }}>
          {todayN === 5 ? tr('أزهرت زرعة اليوم', "Today's plant is in bloom") : tr('زرعة اليوم تكبر', "Today's plant is growing")}
        </AppText>
        <AppText variant="caption" center>
          {tr('كل صلاة تسجّلها تسقي زرعتك، وبالصلوات الخمس تُزهر. والصلاة الفائتة ما تذبّلها — بس تنتظرك.', 'Each prayer you log waters your plant; with all five it blooms. A missed prayer never wilts it — it simply waits for you.')}
        </AppText>
      </Card>

      <Row gap={space.sm} style={{ marginVertical: space.lg }}>
        {[
          { v: planted, l: tr('صلاة زرعتها', 'prayers planted') },
          { v: blooms, l: tr('زهرة مكتملة', 'full blooms') },
        ].map(x => (
          <Card key={x.l} style={{ flex: 1, alignItems: 'center', paddingVertical: space.md }}>
            <AppText variant="title" color={t.primary}>{arabicNumber(x.v)}</AppText>
            <AppText variant="caption">{x.l}</AppText>
          </Card>
        ))}
      </Row>

      <Section title={tr('آخر ٤ أسابيع', 'Last 4 weeks')}>
        <Card style={{ padding: space.sm }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {list.map(x => {
              const isToday = x.k === today;
              return (
                <View key={x.k} style={{ width: `${100 / 7}%`, alignItems: 'center', paddingVertical: 4, borderRadius: radius.sm, backgroundColor: isToday ? t.primarySoft : 'transparent' }}>
                  <Plant stage={x.n} size={34} sparkle={x.sparkle} animate={false} sleepy />
                  <AppText variant="caption" style={{ fontSize: 11, lineHeight: 14 }} color={isToday ? t.primary : t.muted}>
                    {isToday ? tr('اليوم', 'Today') : arabicNumber(x.d.getDate())}
                  </AppText>
                </View>
              );
            })}
          </View>
        </Card>
      </Section>
    </Screen>
  );
}
