import { router, useLocalSearchParams } from 'expo-router';
import React, { useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { AppText, Button, Row, Screen } from '@/components/ui';
import { arabicNumber, BISMILLAH, surah } from '@/content/quran';
import { useStore } from '@/storage/store';
import { FONTS, radius, space, useTheme } from '@/theme';

const CHUNK = 8; // آيات في كل فقرة

export default function SurahReader() {
  const t = useTheme();
  const params = useLocalSearchParams<{ id: string; ayah?: string }>();
  const id = Math.min(114, Math.max(1, Number(params.id) || 1));
  const s = surah(id);
  const { settings, updateSettings } = useStore();
  const size = settings.quranFontSize;
  const marked = settings.lastRead?.surah === id ? settings.lastRead.ayah : null;
  const startAyah = Number(params.ayah) || 0;
  const listRef = useRef<FlatList<number>>(null);
  const [scrolled, setScrolled] = useState(false);

  const chunks = useMemo(() => Array.from({ length: Math.ceil(s.verses.length / CHUNK) }, (_, i) => i), [s]);
  // الفاتحة: البسملة هي الآية الأولى. التوبة: بلا بسملة.
  const showBismillah = id !== 1 && id !== 9;

  const mark = (ayah: number) => updateSettings({ lastRead: { surah: id, ayah } });
  const setSize = (d: number) => updateSettings({ quranFontSize: Math.max(18, Math.min(40, size + d)) });

  return (
    <Screen
      title={`سورة ${s.name}`}
      back
      scroll={false}
      contentStyle={{ paddingHorizontal: 0, paddingBottom: 0, paddingTop: 0 }}
      headerRight={
        <Row gap={6}>
          <Pressable accessibilityLabel="تصغير الخط" onPress={() => setSize(-2)} style={[styles.sizeBtn, { backgroundColor: t.surfaceAlt }]}>
            <AppText variant="caption" weight="bold">ع-</AppText>
          </Pressable>
          <Pressable accessibilityLabel="تكبير الخط" onPress={() => setSize(2)} style={[styles.sizeBtn, { backgroundColor: t.surfaceAlt }]}>
            <AppText variant="label" weight="bold">ع+</AppText>
          </Pressable>
        </Row>
      }
    >
      <FlatList
        ref={listRef}
        data={chunks}
        keyExtractor={i => String(i)}
        contentContainerStyle={{ paddingHorizontal: space.lg, paddingBottom: space.xxl * 2 }}
        initialNumToRender={startAyah ? Math.ceil(startAyah / CHUNK) + 2 : 4}
        onContentSizeChange={() => {
          if (!scrolled && startAyah > CHUNK) {
            setScrolled(true);
            setTimeout(() => listRef.current?.scrollToIndex({ index: Math.floor((startAyah - 1) / CHUNK), animated: false }), 50);
          }
        }}
        onScrollToIndexFailed={info => setTimeout(() => listRef.current?.scrollToOffset({ offset: info.averageItemLength * info.index, animated: false }), 100)}
        ListHeaderComponent={
          <View style={{ alignItems: 'center', paddingVertical: space.lg }}>
            <View style={[styles.frame, { borderColor: t.sand }]}>
              <Text style={{ fontFamily: FONTS.quran, fontSize: 26, lineHeight: 44, color: t.sand }}>سورة {s.name}</Text>
            </View>
            <AppText variant="caption" style={{ marginTop: space.sm }}>
              {s.type === 'meccan' ? 'مكية' : 'مدنية'} · {arabicNumber(s.total_verses)} آية · اضغط على آية لحفظ موضعك
            </AppText>
            {showBismillah ? (
              <Text style={{ fontFamily: FONTS.quran, fontSize: size, lineHeight: size * 2, color: t.text, marginTop: space.md }}>{BISMILLAH}</Text>
            ) : null}
          </View>
        }
        renderItem={({ item: c }) => (
          <Text style={{ fontFamily: FONTS.quran, fontSize: size, lineHeight: size * 2.1, color: t.text, textAlign: 'justify', writingDirection: 'rtl' }}>
            {s.verses.slice(c * CHUNK, c * CHUNK + CHUNK).map(v => (
              <Text key={v.id} onPress={() => mark(v.id)} style={marked === v.id ? { backgroundColor: t.sandSoft } : undefined} suppressHighlighting>
                {v.text}
                <Text style={{ color: t.sand }}>{` ﴿${arabicNumber(v.id)}﴾ `}</Text>
              </Text>
            ))}
          </Text>
        )}
        ListFooterComponent={
          <Row gap={space.sm} style={{ marginTop: space.xl }}>
            {id > 1 ? <Button kind="soft" title="السورة السابقة" style={{ flex: 1 }} onPress={() => router.replace({ pathname: '/surah/[id]', params: { id: String(id - 1) } })} /> : null}
            {id < 114 ? <Button kind="soft" title="السورة التالية" style={{ flex: 1 }} onPress={() => router.replace({ pathname: '/surah/[id]', params: { id: String(id + 1) } })} /> : null}
          </Row>
        }
      />
      {marked ? (
        <View pointerEvents="none" style={[styles.badge, { backgroundColor: t.surface, borderColor: t.border }]}>
          <Icon name="quran" size={16} color={t.sand} />
          <AppText variant="caption">موضعك: الآية {arabicNumber(marked)}</AppText>
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  sizeBtn: { minWidth: 38, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  frame: { borderWidth: 1, borderRadius: radius.pill, paddingHorizontal: space.xl, paddingVertical: 2 },
  badge: { position: 'absolute', bottom: space.lg, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: space.md, paddingVertical: 6, borderRadius: radius.pill, borderWidth: StyleSheet.hairlineWidth },
});
