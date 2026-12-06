import { useLocalSearchParams } from 'expo-router';
import { isEn, tr } from '@/i18n';
import React from 'react';
import { Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';
import { Icon } from '@/components/Icon';
import { AppText, Button, Card, PressableScale, Row, Screen } from '@/components/ui';
import { WALLET_LINKS } from '@/config';
import { ADHKAR } from '@/content/adhkar';
import { arabicDigits, ayat, BISMILLAH } from '@/content/quran';
import { categoryProgress } from '@/lib/adhkarProgress';
import { success, tap } from '@/lib/haptics';
import type { Dhikr, DhikrCategory } from '@/models/types';
import { useStore, useToday } from '@/storage/store';
import { FONTS, radius, space, useTheme } from '@/theme';

export default function AdhkarReader() {
  const t = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const cat = ADHKAR.find(c => c.id === id) ?? ADHKAR[0];
  const { settings } = useStore();
  const { day, update } = useToday();
  const counts = day.adhkarProgress?.[cat.id] ?? [];
  const { done, total } = categoryProgress(cat, counts);

  const press = (i: number) => {
    const d = cat.items[i];
    const cur = counts[i] ?? 0;
    if (cur >= d.count) return;
    const next = [...counts];
    next[i] = cur + 1;
    const nowComplete = categoryProgress(cat, next).done === total;
    next[i] === d.count ? success(settings.haptics) : tap(settings.haptics);
    update(dl => ({
      adhkarProgress: { ...dl.adhkarProgress, [cat.id]: next },
      ...(nowComplete && cat.id === 'morning' ? { adhkarMorning: true } : {}),
      ...(nowComplete && cat.id === 'evening' ? { adhkarEvening: true } : {}),
    }));
  };
  const reset = () => update(dl => ({ adhkarProgress: { ...dl.adhkarProgress, [cat.id]: [] } }));

  return (
    <Screen
      title={cat.title}
      back
      headerRight={
        <Pressable onPress={reset} accessibilityRole="button" hitSlop={8} style={[styles.reset, { backgroundColor: t.surfaceAlt }]}>
          <AppText variant="caption">{tr('إعادة', 'Reset')}</AppText>
        </Pressable>
      }
    >
      <View style={[styles.progress, { backgroundColor: t.surfaceAlt }]}>
        <View style={{ width: `${(done / total) * 100}%`, height: '100%', backgroundColor: t.primary, borderRadius: radius.pill }} />
      </View>
      <AppText variant="caption" style={{ marginBottom: space.md }}>
        {tr(`${done} من ${total} · اضغط على الذكر للعدّ`, `${done} of ${total} · Tap a dhikr to count`)}
      </AppText>

      <View style={{ gap: space.sm }}>
        {cat.items.map((d, i) => (
          <DhikrCard key={i} d={d} count={counts[i] ?? 0} onPress={() => press(i)} />
        ))}
      </View>

      {done === total ? (
        <Card tone="primary" style={{ marginTop: space.lg, alignItems: 'center' }}>
          <Icon name="leaf" color={t.primary} size={30} />
          <AppText variant="heading" style={{ marginTop: space.sm }}>{tr('تقبّل الله منك', 'May Allah accept it from you')}</AppText>
        </Card>
      ) : null}

      <WalletButtons cat={cat} />
    </Screen>
  );
}

function DhikrCard({ d, count, onPress }: { d: Dhikr; count: number; onPress: () => void }) {
  const t = useTheme();
  const complete = count >= d.count;
  const remaining = d.count - count;
  return (
    <PressableScale onPress={onPress} accessibilityRole="button" accessibilityLabel={tr(`${d.title ?? 'ذكر'}، المتبقي ${remaining}`, `${d.title ?? 'Dhikr'}, ${remaining} remaining`)}>
      <Card style={complete ? { opacity: 0.5 } : undefined}>
        {d.title ? <AppText variant="caption" color={t.sand} weight="medium">{d.title}</AppText> : null}
        {d.q ? (
          <Text style={{ fontFamily: FONTS.quran, fontSize: 22, lineHeight: 46, color: t.text, writingDirection: 'rtl', textAlign: isEn() ? 'right' : undefined }}>
            {d.opening ? <Text style={{ color: t.muted, fontSize: 17 }}>{d.opening}{'\n'}</Text> : null}
            {d.bismillah ? <Text>{BISMILLAH}{'\n'}</Text> : null}
            {ayat(d.q[0], d.q[1], d.q[2]).map((v, k) => (
              <Text key={k}>
                {v}
                <Text style={{ color: t.sand }}>{` ﴿${arabicDigits(d.q![1] + k)}﴾ `}</Text>
              </Text>
            ))}
          </Text>
        ) : (
          <AppText style={{ fontSize: 19, lineHeight: 36, writingDirection: 'rtl', textAlign: isEn() ? 'right' : undefined }}>{d.text}</AppText>
        )}
        {d.meaning ? <AppText style={{ marginTop: space.sm, fontSize: 15, lineHeight: 23 }}>{d.meaning}</AppText> : null}
        {d.note ? <AppText variant="caption" style={{ marginTop: space.sm }}>{d.note}</AppText> : null}
        <Row style={{ justifyContent: 'space-between', marginTop: space.md }}>
          <AppText variant="caption" style={{ flex: 1 }}>{d.source ?? (d.q ? tr('قرآن كريم', 'Holy Quran') : '')}</AppText>
          <View style={[styles.counter, { backgroundColor: complete ? t.primary : t.primarySoft }]}>
            {complete ? (
              <Icon name="check" size={18} color={t.onPrimary} strokeWidth={2.4} />
            ) : (
              <AppText variant="label" color={t.primary}>{remaining}</AppText>
            )}
          </View>
        </Row>
      </Card>
    </PressableScale>
  );
}

function WalletButtons({ cat }: { cat: DhikrCategory }) {
  if (cat.id !== 'morning' && cat.id !== 'evening') return null;
  const links = WALLET_LINKS[cat.id];
  const url = Platform.OS === 'ios' ? links.apple : Platform.OS === 'android' ? links.google : links.apple || links.google;
  if (!url) return null;
  const label = Platform.OS === 'android' ? tr('أضف إلى Google Wallet', 'Add to Google Wallet') : tr('أضف إلى Apple Wallet', 'Add to Apple Wallet');
  return <Button title={label} icon="wallet" onPress={() => Linking.openURL(url)} style={{ marginTop: space.xl, backgroundColor: '#000' }} />;
}

const styles = StyleSheet.create({
  reset: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: radius.pill },
  progress: { height: 6, borderRadius: radius.pill, overflow: 'hidden', marginBottom: 6 },
  counter: { minWidth: 48, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 12 },
});
