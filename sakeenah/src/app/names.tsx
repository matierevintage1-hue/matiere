import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Card, Screen } from '@/components/ui';
import { NAMES } from '@/content/adhkar';
import { arabicNumber } from '@/content/quran';
import { FONTS, radius, space, useTheme } from '@/theme';

export default function NamesScreen() {
  const t = useTheme();
  return (
    <Screen title="أسماء الله الحسنى" back>
      <Card tone="sand" style={{ marginBottom: space.lg }}>
        <AppText variant="quote">«إن لله تسعةً وتسعين اسمًا، مئةً إلا واحدًا، من أحصاها دخل الجنة»</AppText>
        <AppText variant="caption" color={t.sand}>متفق عليه</AppText>
      </Card>
      <View style={styles.grid}>
        {NAMES.map((n, i) => (
          <View key={n} style={[styles.cell, { backgroundColor: t.surface, borderColor: t.border }]}>
            <AppText style={{ fontFamily: FONTS.quran, fontSize: 21, lineHeight: 38, color: t.primary }} center>{n}</AppText>
            <AppText variant="caption" center style={{ fontSize: 11 }}>{arabicNumber(i + 1)}</AppText>
          </View>
        ))}
      </View>
      <AppText variant="caption" center style={{ marginTop: space.lg }}>القائمة المشهورة من رواية الترمذي، وفي تعيينها خلاف بين أهل العلم.</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: space.sm },
  cell: { width: '31.8%', borderRadius: radius.md, borderWidth: StyleSheet.hairlineWidth, paddingVertical: space.sm },
});
