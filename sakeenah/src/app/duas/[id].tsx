import { useLocalSearchParams } from 'expo-router';
import React from 'react';
import { View } from 'react-native';
import { AppText, Card, Row, Screen } from '@/components/ui';
import { DUAS, duaMeaning, duaNote, duaSource, duaTitle } from '@/content/duas';
import { isEn, tr } from '@/i18n';
import { space, useTheme } from '@/theme';

export default function DuaCategoryScreen() {
  const t = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const cat = DUAS.find(c => c.id === id) ?? DUAS[0];
  return (
    <Screen title={duaTitle(cat)} back>
      <View style={{ gap: space.sm }}>
        {cat.items.map((d, i) => (
          <Card key={i}>
            {duaNote(d) ? <AppText variant="caption" color={t.sand} weight="medium" style={{ marginBottom: 4 }}>{duaNote(d)}</AppText> : null}
            <AppText style={{ fontSize: 19, lineHeight: 36, writingDirection: 'rtl', textAlign: isEn() ? 'right' : undefined }}>{d.text}</AppText>
            {duaMeaning(d) ? <AppText style={{ marginTop: space.sm, fontSize: 15, lineHeight: 23 }}>{duaMeaning(d)}</AppText> : null}
            <Row style={{ justifyContent: 'space-between', marginTop: space.sm }}>
              <AppText variant="caption">{duaSource(d)}</AppText>
              {d.count && d.count > 1 ? <AppText variant="caption" color={t.primary} weight="medium">{tr(`${d.count} مرات`, `${d.count} times`)}</AppText> : null}
            </Row>
          </Card>
        ))}
      </View>
      <AppText variant="caption" center style={{ marginTop: space.xl }}>{tr('المصدر: حصن المسلم للشيخ سعيد القحطاني', 'Source: Hisn al-Muslim by Sa‘id al-Qahtani')}</AppText>
    </Screen>
  );
}
