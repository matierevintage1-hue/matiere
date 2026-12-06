import React from 'react';
import { isEn, tr } from '@/i18n';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { AppText, Button, Row, Screen } from '@/components/ui';
import { TASBEEH_PHRASES, tasbeehMeaning } from '@/content/adhkar';
import { success, tap } from '@/lib/haptics';
import { useStore } from '@/storage/store';
import { FONTS, radius, space, useTheme } from '@/theme';

const TARGETS = [33, 100, 0]; // 0 = بلا حد
const SIZE = 260;
const R = 120;
const C = 2 * Math.PI * R;

export default function TasbeehScreen() {
  const t = useTheme();
  const { settings, updateSettings } = useStore();
  const tb = settings.tasbeeh;
  const set = (p: Partial<typeof tb>) => updateSettings({ tasbeeh: { ...tb, ...p } });

  const onTap = () => {
    const count = tb.count + 1;
    const hit = tb.target > 0 && count % tb.target === 0;
    hit ? success(settings.haptics) : tap(settings.haptics);
    set({ count, total: tb.total + 1 });
  };

  const inRound = tb.target > 0 ? tb.count % tb.target : 0;
  const rounds = tb.target > 0 ? Math.floor(tb.count / tb.target) : 0;
  const progress = tb.target > 0 ? (inRound === 0 && tb.count > 0 ? 1 : inRound / tb.target) : 0;

  return (
    <Screen title={tr('السبحة', 'Tasbeeh')} back contentStyle={{ alignItems: 'center' }}>
      <View style={styles.pills}>
        {TASBEEH_PHRASES.map((p, i) => (
          <Pressable
            key={i}
            onPress={() => set({ phrase: i, count: 0 })}
            accessibilityRole="radio"
            accessibilityState={{ selected: tb.phrase === i }}
            style={[styles.pill, { borderColor: tb.phrase === i ? t.primary : t.border, backgroundColor: tb.phrase === i ? t.primarySoft : t.surface }]}
          >
            <AppText variant="caption" color={tb.phrase === i ? t.primary : t.text}>{p}</AppText>
          </Pressable>
        ))}
      </View>

      <AppText variant="heading" center style={{ marginTop: space.lg, fontSize: 22, lineHeight: 36 }}>
        {TASBEEH_PHRASES[tb.phrase] ?? TASBEEH_PHRASES[0]}
      </AppText>
      {isEn() ? <AppText variant="caption" center>{tasbeehMeaning(TASBEEH_PHRASES[tb.phrase] ?? TASBEEH_PHRASES[0])}</AppText> : null}

      <Pressable onPress={onTap} accessibilityRole="button" accessibilityLabel={tr(`تسبيح، العدد ${tb.count}`, `Count ${tb.count}`)} style={({ pressed }) => [{ marginVertical: space.xl, transform: [{ scale: pressed ? 0.97 : 1 }] }]}>
        <Svg width={SIZE} height={SIZE}>
          <Circle cx={SIZE / 2} cy={SIZE / 2} r={R} stroke={t.surfaceAlt} strokeWidth={8} fill={t.surface} />
          <Circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            stroke={t.primary}
            strokeWidth={8}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${C * progress} ${C}`}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
          />
        </Svg>
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <View style={styles.center}>
            <AppText style={{ fontFamily: FONTS.bold, fontSize: 64, lineHeight: 80, color: t.primary }}>{tb.target > 0 ? inRound || (tb.count ? tb.target : 0) : tb.count}</AppText>
            <AppText variant="caption">{tb.target > 0 ? tr(`من ${tb.target}${rounds ? ` · ${rounds} دورة` : ''}`, `of ${tb.target}${rounds ? ` · ${rounds} rounds` : ''}`) : tr('بلا حد', 'No limit')}</AppText>
          </View>
        </View>
      </Pressable>

      <Row gap={space.sm} style={{ marginBottom: space.md }}>
        {TARGETS.map(n => (
          <Pressable
            key={n}
            onPress={() => set({ target: n, count: 0 })}
            style={[styles.pill, { borderColor: tb.target === n ? t.primary : t.border, backgroundColor: tb.target === n ? t.primarySoft : t.surface }]}
          >
            <AppText variant="caption" color={tb.target === n ? t.primary : t.text}>{n ? n : '∞'}</AppText>
          </Pressable>
        ))}
      </Row>
      <Button kind="ghost" title={tr('تصفير العدّاد', 'Reset counter')} onPress={() => set({ count: 0 })} />
      <AppText variant="caption" style={{ marginTop: space.sm }}>{tr('مجموع تسبيحاتك: ', 'Your total: ')}{tb.total.toLocaleString('en')}</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  pills: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  pill: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: radius.pill, borderWidth: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
