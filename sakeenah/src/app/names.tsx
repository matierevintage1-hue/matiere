import React from 'react';
import { isEn, tr } from '@/i18n';
import { StyleSheet, View } from 'react-native';
import { AppText, Card, Screen } from '@/components/ui';
import { NAMES, nameEn } from '@/content/adhkar';
import { arabicNumber } from '@/content/quran';
import { FONTS, radius, space, useTheme } from '@/theme';

export default function NamesScreen() {
  const t = useTheme();
  return (
    <Screen title={tr('أسماء الله الحسنى', 'The 99 Names of Allah')} back>
      <Card tone="sand" style={{ marginBottom: space.lg }}>
        <AppText variant="quote" style={{ writingDirection: 'rtl', textAlign: isEn() ? 'right' : undefined }}>«إن لله تسعةً وتسعين اسمًا، مئةً إلا واحدًا، من أحصاها دخل الجنة»</AppText>
        {isEn() ? <AppText variant="caption" style={{ fontStyle: 'italic' }}>Allah has ninety-nine names, one hundred less one; whoever enumerates them will enter Paradise.</AppText> : null}
        <AppText variant="caption" color={t.sand}>{tr('متفق عليه', 'Al-Bukhari & Muslim')}</AppText>
      </Card>
      <View style={styles.grid}>
        {NAMES.map((n, i) => (
          <View key={n} style={[styles.cell, { backgroundColor: t.surface, borderColor: t.border }]}>
            <AppText style={{ fontFamily: FONTS.quran, fontSize: 21, lineHeight: 38, color: t.primary }} center>{n}</AppText>
            {isEn() ? (
              <>
                <AppText variant="caption" weight="medium" color={t.text} center style={{ fontSize: 11.5, lineHeight: 16 }}>{nameEn(i)[0]}</AppText>
                <AppText variant="caption" center style={{ fontSize: 10.5, lineHeight: 15, paddingHorizontal: 4 }}>{nameEn(i)[1]}</AppText>
              </>
            ) : null}
            <AppText variant="caption" center style={{ fontSize: 11 }}>{arabicNumber(i + 1)}</AppText>
          </View>
        ))}
      </View>
      <AppText variant="caption" center style={{ marginTop: space.lg }}>{tr('القائمة المشهورة من رواية الترمذي، وفي تعيينها خلاف بين أهل العلم.', 'The well-known list narrated by At-Tirmidhi; scholars differ on the exact list.')}</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: space.sm },
  cell: { width: '31.8%', borderRadius: radius.md, borderWidth: StyleSheet.hairlineWidth, paddingVertical: space.sm },
});
