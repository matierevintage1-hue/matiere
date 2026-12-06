import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  type PressableProps,
  type StyleProp,
  type TextInputProps,
  type TextProps,
  type ViewStyle,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { accentOf, FONTS, radius, softShadow, space, useTheme } from '@/theme';
import Svg, { Circle, Defs, LinearGradient, Rect, Stop } from 'react-native-svg';
import { Icon } from './Icon';
import { isEn, tr } from '@/i18n';

/* ---------- نص ---------- */

type Variant = 'title' | 'heading' | 'body' | 'label' | 'caption' | 'quote';

export function AppText({
  variant = 'body',
  color,
  weight,
  center,
  style,
  ...rest
}: TextProps & { variant?: Variant; color?: string; weight?: keyof typeof FONTS; center?: boolean }) {
  const t = useTheme();
  const v = VARIANTS[variant];
  return (
    <Text
      {...rest}
      style={[
        { color: color ?? (variant === 'caption' ? t.muted : t.text), fontFamily: FONTS[weight ?? v.weight], fontSize: v.size, lineHeight: v.line, writingDirection: isEn() ? 'ltr' : 'rtl' },
        center && { textAlign: 'center' },
        style,
      ]}
    />
  );
}

const VARIANTS: Record<Variant, { size: number; line: number; weight: keyof typeof FONTS }> = {
  title: { size: 34, line: 46, weight: 'displayHeavy' },
  heading: { size: 20, line: 30, weight: 'display' },
  body: { size: 16, line: 25, weight: 'regular' },
  label: { size: 15.5, line: 22, weight: 'medium' },
  caption: { size: 13, line: 19, weight: 'regular' },
  quote: { size: 17, line: 29, weight: 'medium' },
};

/* ---------- حاويات ---------- */

export function Screen({
  children,
  scroll = true,
  contentStyle,
  title,
  back,
  headerRight,
}: {
  children: React.ReactNode;
  scroll?: boolean;
  contentStyle?: StyleProp<ViewStyle>;
  /** عنوان مع زر رجوع (للشاشات الفرعية) */
  title?: string;
  back?: boolean;
  headerRight?: React.ReactNode;
}) {
  const t = useTheme();
  const insets = useSafeAreaInsets();
  const header = title ? (
    <View style={[styles.header, { paddingTop: insets.top + space.sm, backgroundColor: t.bg }]}>
      {back ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={tr('رجوع', 'Back')}
          hitSlop={10}
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          style={[styles.backBtn, { backgroundColor: t.surface }, softShadow(t)]}
        >
          <View style={{ transform: [{ scaleX: -1 }] }}>
            <Icon name="chevron" size={20} color={t.text} />
          </View>
        </Pressable>
      ) : null}
      <AppText variant="heading" style={{ flex: 1, fontSize: 24, lineHeight: 34 }} numberOfLines={1}>{title}</AppText>
      {headerRight}
    </View>
  ) : null;
  const pad = { paddingTop: title ? space.sm : insets.top + space.lg, paddingBottom: space.xxl * 2, paddingHorizontal: space.lg };
  if (!scroll)
    return (
      <View style={{ flex: 1, backgroundColor: t.bg }}>
        {header}
        <View style={[{ flex: 1 }, pad, contentStyle]}>{children}</View>
      </View>
    );
  return (
    <View style={{ flex: 1, backgroundColor: t.bg }}>
      {header}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={[pad, contentStyle]} keyboardShouldPersistTaps="handled">
        {children}
      </ScrollView>
    </View>
  );
}

/** قائمة تنقل: أيقونة + عنوان + وصف */
export function NavRow({ icon, title, sub, onPress, last }: { icon: string; title: string; sub?: string; onPress: () => void; last?: boolean }) {
  const t = useTheme();
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      style={{ flexDirection: 'row', alignItems: 'center', gap: space.md, paddingVertical: space.md, borderBottomWidth: last ? 0 : StyleSheet.hairlineWidth, borderColor: t.border }}
    >
      <View style={[styles.navIcon, { backgroundColor: t.accent[accentOf(icon)] }]}>
        <Icon name={icon} color="#FFFFFF" size={19} strokeWidth={2} />
      </View>
      <View style={{ flex: 1 }}>
        <AppText variant="label">{title}</AppText>
        {sub ? <AppText variant="caption">{sub}</AppText> : null}
      </View>
      <Icon name="chevron" color={t.muted} size={16} />
    </PressableScale>
  );
}

export function Card({ children, style, tone = 'surface' }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; tone?: 'surface' | 'primary' | 'sand' }) {
  const t = useTheme();
  const bg = tone === 'primary' ? t.primarySoft : tone === 'sand' ? t.sandSoft : t.surface;
  return <View style={[styles.card, { backgroundColor: bg }, tone === 'surface' && softShadow(t), style]}>{children}</View>;
}

export function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <View style={{ marginBottom: space.xl }}>
      <View style={styles.sectionHead}>
        <AppText variant="heading" style={{ flex: 1 }}>{title}</AppText>
        {action}
      </View>
      {children}
    </View>
  );
}

export function Row({ children, style, gap = space.sm }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; gap?: number }) {
  return <View style={[{ flexDirection: 'row', alignItems: 'center', gap }, style]}>{children}</View>;
}

/* ---------- أزرار ---------- */

export function Button({
  title,
  onPress,
  kind = 'primary',
  icon,
  disabled,
  style,
}: {
  title: string;
  onPress?: () => void;
  kind?: 'primary' | 'soft' | 'ghost';
  icon?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const t = useTheme();
  const bg = kind === 'primary' ? t.primary : kind === 'soft' ? t.primarySoft : 'transparent';
  const fg = kind === 'primary' ? t.onPrimary : t.primary;
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => [styles.button, { backgroundColor: bg, opacity: disabled ? 0.45 : pressed ? 0.85 : 1, transform: [{ scale: pressed ? 0.98 : 1 }] }, style]}
    >
      {icon ? <Icon name={icon} size={20} color={fg} /> : null}
      <AppText variant="label" weight="bold" color={fg}>{title}</AppText>
    </Pressable>
  );
}

export function PressableScale({ style, ...rest }: PressableProps & { style?: StyleProp<ViewStyle> }) {
  return <Pressable {...rest} style={({ pressed }) => [style, pressed && { transform: [{ scale: 0.97 }], opacity: 0.92 }]} />;
}

/* ---------- عناصر إدخال ---------- */

export function ToggleTile({ label, sub, icon, on, onPress }: { label: string; sub?: string; icon: string; on: boolean; onPress: () => void }) {
  const t = useTheme();
  const a = accentOf(icon);
  return (
    <PressableScale
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: on }}
      style={[styles.tile, { backgroundColor: on ? t.accentSoft[a] : t.surface }, !on && softShadow(t)]}
    >
      <Row style={{ justifyContent: 'space-between', alignSelf: 'stretch' }}>
        <View style={[styles.navIcon, { width: 36, height: 36, borderRadius: 11, backgroundColor: t.accent[a] }]}>
          <Icon name={icon} color="#FFFFFF" size={19} />
        </View>
        <View style={[styles.check, { backgroundColor: on ? t.primary : 'transparent', borderColor: on ? t.primary : t.border }]}>
          {on ? <Icon name="check" size={14} color={t.onPrimary} strokeWidth={2.4} /> : null}
        </View>
      </Row>
      <AppText variant="label" style={{ marginTop: space.sm }}>{label}</AppText>
      {sub ? <AppText variant="caption">{sub}</AppText> : null}
    </PressableScale>
  );
}

export function Stepper({ value, onChange, min = 0, max = 604, suffix }: { value: number; onChange: (v: number) => void; min?: number; max?: number; suffix?: string }) {
  const t = useTheme();
  const btn = (icon: string, d: number) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={d > 0 ? tr('زيادة', 'Increase') : tr('إنقاص', 'Decrease')}
      onPress={() => onChange(Math.max(min, Math.min(max, value + d)))}
      style={({ pressed }) => [styles.stepBtn, { backgroundColor: t.primarySoft, opacity: pressed ? 0.7 : 1 }]}
    >
      <Icon name={icon} size={18} color={t.primary} strokeWidth={2.4} />
    </Pressable>
  );
  return (
    <Row gap={space.md}>
      {btn('plus', 1)}
      <AppText variant="heading" style={{ minWidth: 36 }} center>
        {value}
      </AppText>
      {btn('minus', -1)}
      {suffix ? <AppText variant="caption">{suffix}</AppText> : null}
    </Row>
  );
}

export function Input(props: TextInputProps) {
  const t = useTheme();
  return (
    <TextInput
      placeholderTextColor={t.muted}
      {...props}
      style={[
        styles.input,
        { backgroundColor: t.surfaceAlt, borderColor: 'transparent', color: t.text, fontFamily: FONTS.regular, textAlign: isEn() ? 'left' : 'right', writingDirection: isEn() ? 'ltr' : 'rtl' },
        props.style,
      ]}
    />
  );
}

export function Segmented<T extends string>({ options, value, onChange }: { options: { value: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  const t = useTheme();
  return (
    <View style={[styles.segment, { backgroundColor: t.surfaceAlt }]}>
      {options.map(o => {
        const on = o.value === value;
        return (
          <Pressable
            key={o.value}
            onPress={() => onChange(o.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: on }}
            style={[styles.segmentItem, on && [{ backgroundColor: t.surface }, softShadow(t)]]}
          >
            <AppText variant="caption" weight={on ? 'bold' : 'medium'} color={on ? t.text : t.muted}>
              {o.label}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Divider() {
  const t = useTheme();
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: t.border, marginVertical: space.md }} />;
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: space.md, paddingHorizontal: space.lg, paddingBottom: space.sm },
  backBtn: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  navIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  card: { borderRadius: radius.lg, padding: space.lg },
  sectionHead: { flexDirection: 'row', alignItems: 'center', marginBottom: space.sm, paddingHorizontal: 2 },
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.sm, paddingVertical: 15, paddingHorizontal: space.xl, borderRadius: radius.pill },
  tile: { flex: 1, borderRadius: radius.lg, padding: space.md, alignItems: 'flex-start' },
  check: { width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  stepBtn: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  input: { borderWidth: 1, borderRadius: radius.md, paddingHorizontal: space.md, paddingVertical: 12, fontSize: 16, minHeight: 50 },
  segment: { flexDirection: 'row', borderRadius: radius.pill, padding: 4 },
  segmentItem: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: radius.pill },
});

/** بطاقة رئيسية بتدرّج أخضر مبهج */
export function Hero({ children, style }: { children: React.ReactNode; style?: StyleProp<ViewStyle> }) {
  const t = useTheme();
  const id = React.useId().replace(/:/g, '');
  return (
    <View style={[{ borderRadius: radius.lg + 4, overflow: 'hidden', padding: space.xl }, softShadow(t, 2), style]}>
      <Svg style={StyleSheet.absoluteFill} width="100%" height="100%" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={t.hero[0]} />
            <Stop offset="1" stopColor={t.hero[1]} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${id})`} />
        <Circle cx="88%" cy="8%" r="90" fill="#FFFFFF" opacity={0.08} />
        <Circle cx="6%" cy="105%" r="70" fill="#FFFFFF" opacity={0.07} />
      </Svg>
      {children}
    </View>
  );
}

/** أيقونة داخل مربع ملوّن (مثل إعدادات iOS) */
export function IconBadge({ name, size = 40, soft }: { name: string; size?: number; soft?: boolean }) {
  const t = useTheme();
  const a = accentOf(name);
  return (
    <View style={{ width: size, height: size, borderRadius: size * 0.3, backgroundColor: soft ? t.accentSoft[a] : t.accent[a], alignItems: 'center', justifyContent: 'center' }}>
      <Icon name={name} size={size * 0.52} color={soft ? t.accent[a] : '#FFFFFF'} />
    </View>
  );
}
