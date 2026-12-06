import { router, useLocalSearchParams } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { AppText, Button, Row, Screen } from '@/components/ui';
import { arabicDigits, arabicNumber, BISMILLAH, surah, surahMeaning, surahTitle, verseTranslation } from '@/content/quran';
import { useStore } from '@/storage/store';
import { useWird } from '@/lib/useWird';
import { pageOf, pagesLabel } from '@/lib/wird';
import { RECITERS, reciterName, useRecitation } from '@/lib/recitation';
import { FONTS, radius, space, useTheme } from '@/theme';

const CHUNK = 8; // آيات في كل فقرة

export default function SurahReader() {
  const t = useTheme();
  const params = useLocalSearchParams<{ id: string; ayah?: string; hl?: string }>();
  // مقطع الحفظ المظلّل: «من-إلى»
  const [hlFrom, hlTo] = (params.hl ?? '').split('-').map(Number);
  const inHl = (a: number) => !!hlFrom && a >= hlFrom && a <= (hlTo || hlFrom);
  const id = Math.min(114, Math.max(1, Number(params.id) || 1));
  const s = surah(id);
  const { settings, updateSettings } = useStore();
  const size = settings.quranFontSize;
  const marked = settings.lastRead?.surah === id ? settings.lastRead.ayah : null;
  const startAyah = Number(params.ayah) || 0;
  const listRef = useRef<FlatList<number>>(null);
  const [scrolled, setScrolled] = useState(false);

  const audio = useRecitation(id, s.verses.length, settings.reciter ?? RECITERS[0].id);
  const playing = audio.current;
  // متابعة الآية المتلوّة بالتمرير
  useEffect(() => {
    if (playing && playing > 0) listRef.current?.scrollToIndex({ index: Math.floor((playing - 1) / CHUNK), animated: true, viewPosition: 0.2 });
  }, [playing]);
  const startPlay = () => audio.playFrom(marked && marked < s.verses.length ? marked + 1 : startAyah || 1);

  const chunks = useMemo(() => Array.from({ length: Math.ceil(s.verses.length / CHUNK) }, (_, i) => i), [s]);
  // الفاتحة: البسملة هي الآية الأولى. التوبة: بلا بسملة.
  const showBismillah = id !== 1 && id !== 9;

  const wird = useWird();
  const target = wird.info.done ? null : wird.info.end;
  const targetHere = target && target.surah === id ? target.ayah : null;
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    if (!toast) return;
    const h = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(h);
  }, [toast]);

  const mark = (ayah: number) => {
    const wasDone = wird.info.done;
    const added = wird.markRead({ surah: id, ayah });
    const total = wird.pagesToday + added;
    if (id === 114 && ayah === s.verses.length) setToast(tr('ختمت القرآن، تقبّل الله منك', 'You completed the Quran — may Allah accept it from you'));
    else if (added && !wasDone && total >= wird.goal) setToast(tr(`أتممت وردك اليوم: ${pagesLabel(total, arabicNumber)}`, `Today’s wird complete: ${pagesLabel(total)}`));
    else if (added) setToast(tr(`أُضيفت ${pagesLabel(added, arabicNumber)} إلى ورد اليوم`, `${pagesLabel(added)} added to today’s wird`));
    else setToast(tr(`حُفظ موضعك: الآية ${arabicNumber(ayah)}`, `Position saved: verse ${ayah}`));
  };
  const setSize = (d: number) => updateSettings({ quranFontSize: Math.max(18, Math.min(40, size + d)) });

  return (
    <Screen
      title={surahTitle(id)}
      back
      scroll={false}
      contentStyle={{ paddingHorizontal: 0, paddingBottom: 0, paddingTop: 0 }}
      headerRight={
        <Row gap={6}>
          <Pressable accessibilityLabel={tr('استماع', 'Listen')} onPress={() => (audio.current == null ? startPlay() : audio.toggle())} style={[styles.sizeBtn, { backgroundColor: t.primarySoft }]}>
            <Icon name={audio.current != null && audio.playing ? 'pause' : 'play'} size={16} color={t.primary} />
          </Pressable>
          <Pressable accessibilityLabel={tr('تصغير الخط', 'Smaller text')} onPress={() => setSize(-2)} style={[styles.sizeBtn, { backgroundColor: t.surfaceAlt }]}>
            <AppText variant="caption" weight="bold">{tr('ع-', 'A-')}</AppText>
          </Pressable>
          <Pressable accessibilityLabel={tr('تكبير الخط', 'Larger text')} onPress={() => setSize(2)} style={[styles.sizeBtn, { backgroundColor: t.surfaceAlt }]}>
            <AppText variant="label" weight="bold">{tr('ع+', 'A+')}</AppText>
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
              {isEn()
                ? `${surahMeaning(id)} · ${s.type === 'meccan' ? 'Meccan' : 'Medinan'} · ${s.total_verses} verses · Tap the last verse you read to log your wird · long-press a verse to listen`
                : `${s.type === 'meccan' ? 'مكية' : 'مدنية'} · ${arabicNumber(s.total_verses)} آية · اضغط على آخر آية قرأتها ليُحسب وردك، واضغط مطولًا على آية لسماعها`}
            </AppText>
            {isEn() ? <AppText variant="caption" style={{ fontSize: 11 }}>Translation of meanings: Saheeh International</AppText> : null}
            {showBismillah ? (
              <Text style={{ fontFamily: FONTS.quran, fontSize: size, lineHeight: size * 2, color: t.text, marginTop: space.md }}>{BISMILLAH}</Text>
            ) : null}
          </View>
        }
        renderItem={({ item: c }) => isEn() ? (
          <View>
            {s.verses.slice(c * CHUNK, c * CHUNK + CHUNK).map(v => (
              <Pressable key={v.id} onPress={() => mark(v.id)} onLongPress={() => audio.playFrom(v.id)} style={[styles.verse, { borderColor: t.border }, inHl(v.id) && { backgroundColor: t.primarySoft }, marked === v.id && { backgroundColor: t.sandSoft }, playing === v.id && { backgroundColor: t.primarySoft }]}>
                <Text style={{ fontFamily: FONTS.quran, fontSize: size, lineHeight: size * 2, color: t.text, textAlign: 'right', writingDirection: 'rtl' }}>
                  {v.text}
                  <Text style={{ color: t.sand }}>{` ﴿${arabicDigits(v.id)}﴾`}</Text>
                </Text>
                <AppText variant="body" style={{ marginTop: 4, fontSize: Math.max(14, size * 0.6), lineHeight: Math.max(14, size * 0.6) * 1.55 }}>
                  <AppText variant="caption" color={t.sand} weight="bold">{id}:{v.id}  </AppText>
                  {verseTranslation(id, v.id)}
                </AppText>
                {targetHere === v.id ? <AppText variant="caption" color={t.primary} weight="bold" style={{ marginTop: 4 }}>◂ end of today’s wird</AppText> : null}
              </Pressable>
            ))}
          </View>
        ) : (
          <Text style={{ fontFamily: FONTS.quran, fontSize: size, lineHeight: size * 2.1, color: t.text, textAlign: 'justify', writingDirection: 'rtl' }}>
            {s.verses.slice(c * CHUNK, c * CHUNK + CHUNK).map(v => (
              <Text key={v.id} onPress={() => mark(v.id)} onLongPress={() => audio.playFrom(v.id)} style={playing === v.id ? { backgroundColor: t.primarySoft } : marked === v.id ? { backgroundColor: t.sandSoft } : inHl(v.id) ? { backgroundColor: t.primarySoft } : undefined} suppressHighlighting>
                {v.text}
                {targetHere === v.id ? <Text style={{ color: t.primary, fontFamily: FONTS.bold, fontSize: size * 0.5 }}>{tr(' ◂ نهاية الورد ', ' ◂ end of wird ')}</Text> : null}
                <Text style={{ color: t.sand }}>{` ﴿${arabicDigits(v.id)}﴾ `}</Text>
              </Text>
            ))}
          </Text>
        )}
        ListFooterComponent={
          <Row gap={space.sm} style={{ marginTop: space.xl }}>
            {id > 1 ? <Button kind="soft" title={tr('السورة السابقة', 'Previous surah')} style={{ flex: 1 }} onPress={() => router.replace({ pathname: '/surah/[id]', params: { id: String(id - 1) } })} /> : null}
            {id < 114 ? <Button kind="soft" title={tr('السورة التالية', 'Next surah')} style={{ flex: 1 }} onPress={() => router.replace({ pathname: '/surah/[id]', params: { id: String(id + 1) } })} /> : null}
          </Row>
        }
      />
      {audio.current != null ? (
        <View style={[styles.player, { backgroundColor: t.surface, borderColor: t.border }]}>
          <Pressable onPress={audio.toggle} accessibilityLabel={audio.playing ? tr('إيقاف مؤقت', 'Pause') : tr('تشغيل', 'Play')} style={[styles.playBtn, { backgroundColor: t.primary }]}>
            <Icon name={audio.playing ? 'pause' : 'play'} size={18} color={t.onPrimary} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <AppText variant="label" numberOfLines={1}>
              {audio.current === 0 ? tr('البسملة', 'Bismillah') : tr(`الآية ${arabicNumber(audio.current)}`, `Verse ${audio.current}`)}
              {audio.buffering ? tr(' · جارٍ التحميل…', ' · loading…') : ''}
            </AppText>
            <AppText variant="caption" numberOfLines={1}>{audio.error ? tr('تعذّر التشغيل، تأكد من الإنترنت', 'Could not play — check your connection') : reciterName(settings.reciter ?? RECITERS[0].id)}</AppText>
          </View>
          <Pressable onPress={audio.stop} accessibilityLabel={tr('إيقاف', 'Stop')} hitSlop={8} style={[styles.playBtn, { backgroundColor: t.surfaceAlt }]}>
            <Icon name="stop" size={16} color={t.text} />
          </Pressable>
        </View>
      ) : null}
      {toast || (marked && audio.current == null) ? (
        <View pointerEvents="none" style={[styles.badge, audio.current != null && { bottom: 88 }, { backgroundColor: toast ? t.primary : t.surface, borderColor: toast ? t.primary : t.border }]}>
          <Icon name={toast ? 'check' : 'quran'} size={16} color={toast ? t.onPrimary : t.sand} />
          <AppText variant="caption" color={toast ? t.onPrimary : undefined}>
            {toast ??
              tr(
                `موضعك: الآية ${arabicNumber(marked!)} · ص ${arabicNumber(pageOf({ surah: id, ayah: marked! }))} · اليوم ${arabicNumber(wird.pagesToday)} من ${arabicNumber(wird.goal)}`,
                `Your place: verse ${marked} · page ${pageOf({ surah: id, ayah: marked! })} · today ${wird.pagesToday}/${wird.goal}`,
              )}
          </AppText>
        </View>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  sizeBtn: { minWidth: 38, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  frame: { borderWidth: 1, borderRadius: radius.pill, paddingHorizontal: space.xl, paddingVertical: 2 },
  verse: { paddingVertical: space.md, borderBottomWidth: StyleSheet.hairlineWidth, borderRadius: radius.sm, paddingHorizontal: 4 },
  player: { position: 'absolute', left: space.lg, right: space.lg, bottom: space.lg, flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.sm, borderRadius: radius.lg, borderWidth: StyleSheet.hairlineWidth, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 10, elevation: 3 },
  playBtn: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  badge: { position: 'absolute', bottom: space.lg, alignSelf: 'center', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: space.md, paddingVertical: 6, borderRadius: radius.pill, borderWidth: StyleSheet.hairlineWidth },
});
