import { router } from 'expo-router';
import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppText, Input, PressableScale } from '@/components/ui';
import { WirdCard } from '@/components/WirdCard';
import { arabicNumber, normalizeArabic, quran } from '@/content/quran';
import { FONTS, space, useTheme } from '@/theme';

export default function QuranScreen() {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const [q, setQ] = useState('');
  const all = quran();

  const list = useMemo(() => {
    const n = normalizeArabic(q);
    if (!n) return all;
    const num = Number(q.replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))));
    return all.filter(s => normalizeArabic(s.name).includes(n) || s.transliteration.toLowerCase().includes(q.toLowerCase()) || s.id === num);
  }, [q, all]);

  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      <FlatList
        data={list}
        keyExtractor={s => String(s.id)}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingHorizontal: space.lg, paddingTop: insets.top + space.lg, paddingBottom: space.xxl * 2 }}
        initialNumToRender={20}
        ListHeaderComponent={
          <View style={{ marginBottom: space.md }}>
            <AppText variant="title" style={{ marginBottom: space.md }}>القرآن الكريم</AppText>
            <View style={{ marginBottom: space.md }}>
              <WirdCard />
            </View>
            <Input value={q} onChangeText={setQ} placeholder="ابحث باسم السورة أو رقمها" returnKeyType="search" />
          </View>
        }
        renderItem={({ item: s }) => (
          <PressableScale
            onPress={() => router.push({ pathname: '/surah/[id]', params: { id: String(s.id) } })}
            style={[styles.row, { borderColor: t.border }]}
            accessibilityRole="button"
            accessibilityLabel={`سورة ${s.name}`}
          >
            <View style={[styles.num, { borderColor: t.sand }]}>
              <AppText variant="caption" color={t.sand} weight="medium">{arabicNumber(s.id)}</AppText>
            </View>
            <View style={{ flex: 1 }}>
              <AppText style={{ fontFamily: FONTS.quran, fontSize: 21, lineHeight: 34 }}>{s.name}</AppText>
              <AppText variant="caption">{s.type === 'meccan' ? 'مكية' : 'مدنية'} · {arabicNumber(s.total_verses)} آية</AppText>
            </View>
          </PressableScale>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.sm, borderBottomWidth: StyleSheet.hairlineWidth },
  num: { width: 38, height: 38, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
