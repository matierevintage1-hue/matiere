import { router } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React from 'react';
import { View } from 'react-native';
import { Icon } from '@/components/Icon';
import { AppText, Card, PressableScale, Row, Screen } from '@/components/ui';
import { ADHKAR } from '@/content/adhkar';
import { useToday } from '@/storage/store';
import { radius, space, useTheme } from '@/theme';
import { categoryProgress } from '@/lib/adhkarProgress';

export default function AdhkarTab() {
  const t = useTheme();
  const { day } = useToday();
  const h = new Date().getHours();
  const suggested = h >= 4 && h < 12 ? 'morning' : h >= 15 && h < 21 ? 'evening' : h >= 21 || h < 4 ? 'sleep' : null;

  return (
    <Screen>
      <AppText variant="title" style={{ marginBottom: space.lg }}>{tr('الأذكار', 'Adhkar')}</AppText>
      <View style={{ gap: space.sm }}>
        {ADHKAR.map(cat => {
          const { done, total } = categoryProgress(cat, day.adhkarProgress?.[cat.id]);
          const complete = done === total;
          return (
            <PressableScale key={cat.id} onPress={() => router.push({ pathname: '/adhkar/[id]', params: { id: cat.id } })} accessibilityRole="button">
              <Card tone={cat.id === suggested && !complete ? 'primary' : 'surface'}>
                <Row gap={space.md}>
                  <View style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: complete ? t.primary : t.surfaceAlt, alignItems: 'center', justifyContent: 'center' }}>
                    <Icon name={complete ? 'check' : cat.icon} color={complete ? t.onPrimary : t.primary} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="label">{cat.title}</AppText>
                    <AppText variant="caption">
                      {complete ? tr('أتممتها اليوم، تقبّل الله', 'Completed today — may Allah accept') : cat.id === suggested ? tr('وقتها الآن', 'Now is the time') : tr(`${total} ذكر`, `${total} adhkar`)}
                    </AppText>
                    <View style={{ height: 4, borderRadius: radius.pill, backgroundColor: t.surfaceAlt, marginTop: 6, overflow: 'hidden' }}>
                      <View style={{ height: 4, width: `${(done / total) * 100}%`, backgroundColor: t.primary }} />
                    </View>
                  </View>
                  <Icon name="chevron" color={t.muted} size={18} />
                </Row>
              </Card>
            </PressableScale>
          );
        })}
      </View>
      <AppText variant="caption" center style={{ marginTop: space.xl }}>{tr('المصدر: حصن المسلم للشيخ سعيد القحطاني', 'Source: Hisn al-Muslim (Fortress of the Muslim) by Sa‘id al-Qahtani')}</AppText>
    </Screen>
  );
}
