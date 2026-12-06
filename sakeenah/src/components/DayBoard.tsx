import React, { useState } from 'react';
import { View } from 'react-native';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { AppText, Row } from '@/components/ui';
import { isEn, tr } from '@/i18n';
import { durationText, formatTime } from '@/lib/dates';
import type { DayPrayerTimes } from '@/lib/prayerTimes';
import { PRAYER_NAMES } from '@/lib/prayerTimes';
import { PRAYER_KEYS, type PrayerKey } from '@/models/types';
import { space, useTheme } from '@/theme';

const H = 110;

/**
 * لوحة اليوم: مثل لوحة مواقيت المسجد — مسار الشمس فوق الأفق، والصلوات الخمس أعمدةً تحته.
 */
export function DayBoard({ times, now, next, top }: { times: DayPrayerTimes; now: Date; next: PrayerKey | null; top: React.ReactNode }) {
  const t = useTheme();
  const WHITE = t.text;
  const FAINT = t.muted;
  const LINE = t.primary;
  const [w, setW] = useState(0);
  const target = next ?? 'fajr';
  const targetTime = next ? times[next] : new Date(times.fajr.getTime() + 864e5);

  // المجال: من قبل الفجر بنصف ساعة إلى بعد العشاء بنصف ساعة
  const t0 = times.fajr.getTime() - 18e5;
  const t1 = times.isha.getTime() + 18e5;
  const rise = times.sunrise.getTime();
  const set = times.maghrib.getTime();
  const horizon = H - 14;
  const amp = H - 26;
  const xOf = (ms: number) => {
    const f = (ms - t0) / (t1 - t0);
    const x = 10 + f * (w - 20);
    return isEn() ? x : w - x;
  };
  const yOf = (ms: number) => {
    if (ms >= rise && ms <= set) return horizon - amp * Math.sin((Math.PI * (ms - rise)) / (set - rise));
    const d = ms < rise ? rise - ms : ms - set;
    return horizon + Math.min(10, d / 6e5);
  };
  const path = (a: number, b: number) => {
    if (b <= a) return '';
    let p = '';
    for (let i = 0; i <= 60; i++) {
      const ms = a + ((b - a) * i) / 60;
      p += `${i ? 'L' : 'M'}${xOf(ms).toFixed(1)} ${yOf(ms).toFixed(1)}`;
    }
    return p;
  };
  const n = Math.min(Math.max(now.getTime(), t0), t1);

  return (
    <View style={{ backgroundColor: t.hero[0], paddingHorizontal: space.lg, paddingBottom: space.lg, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 }}>
      {top}
      <AppText variant="caption" color={FAINT} style={{ marginTop: space.xl }}>
        {next ? tr('الصلاة القادمة', 'Next prayer') : tr('فجر الغد', "Tomorrow's Fajr")}
      </AppText>
      <Row style={{ justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <AppText variant="title" color={WHITE} style={{ fontSize: 40, lineHeight: 54 }}>{PRAYER_NAMES[target]}</AppText>
        <View style={{ alignItems: isEn() ? 'flex-end' : 'flex-start', paddingBottom: 10 }}>
          <AppText variant="heading" color={LINE} style={{ fontSize: 20, lineHeight: 28 }}>{formatTime(targetTime)}</AppText>
          <AppText variant="caption" color={FAINT}>{tr('بعد ', 'in ')}{durationText(targetTime.getTime() - now.getTime())}</AppText>
        </View>
      </Row>

      <View style={{ height: H, marginTop: space.md }} onLayout={e => setW(e.nativeEvent.layout.width)}>
        {w > 0 ? (
          <Svg width={w} height={H}>
            <Line x1={0} x2={w} y1={horizon} y2={horizon} stroke={LINE} strokeOpacity={0.2} strokeWidth={1} />
            <Path d={path(t0, n)} stroke={LINE} strokeWidth={2} fill="none" strokeLinecap="round" />
            <Path d={path(n, t1)} stroke={LINE} strokeOpacity={0.4} strokeWidth={1.6} strokeDasharray="2 6" fill="none" strokeLinecap="round" />
            {PRAYER_KEYS.map(k => {
              const ms = times[k].getTime();
              const isNext = k === next;
              return <Circle key={k} cx={xOf(ms)} cy={yOf(ms)} r={isNext ? 5 : 3.5} fill={isNext ? t.accent.sun : ms <= now.getTime() ? LINE : t.hero[0]} stroke={isNext ? t.accent.sun : LINE} strokeWidth={1.5} />;
            })}
            <Circle cx={xOf(n)} cy={yOf(n)} r={14} fill={t.accent.sun} opacity={0.22} />
            <Circle cx={xOf(n)} cy={yOf(n)} r={7} fill={t.accent.sun} />
          </Svg>
        ) : null}
      </View>

      {/* أعمدة المواقيت */}
      <Row gap={4} style={{ marginTop: space.md }}>
        {PRAYER_KEYS.map(k => {
          const on = k === next;
          return (
            <View key={k} style={{ flex: 1, alignItems: 'center', paddingVertical: 10, gap: 2, borderRadius: 16, backgroundColor: on ? t.bg : 'transparent' }}>
              <AppText variant="caption" weight={on ? 'bold' : 'medium'} color={on ? t.primary : WHITE}>{PRAYER_NAMES[k]}</AppText>
              <AppText variant="caption" color={on ? t.primary : FAINT} style={{ fontSize: 12 }}>{formatTime(times[k])}</AppText>
            </View>
          );
        })}
      </Row>
    </View>
  );
}
