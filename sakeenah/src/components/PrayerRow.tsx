import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import type { PrayerKey, PrayerStatus } from '@/models/types';
import { PRAYER_NAMES } from '@/lib/prayerTimes';
import { formatTime } from '@/lib/dates';
import { radius, space, useTheme, type Palette } from '@/theme';
import { AppText } from './ui';
import { localized } from '@/i18n';

export const STATUS_LABELS: Record<PrayerStatus, string> = localized({
  jamaah: ['جماعة', 'Jama‘ah'],
  ontime: ['في وقتها', 'On time'],
  late: ['متأخرة', 'Late'],
  missed: ['فاتت', 'Missed'],
});
const ORDER: PrayerStatus[] = ['jamaah', 'ontime', 'late', 'missed'];

export function statusColors(s: PrayerStatus, t: Palette) {
  switch (s) {
    case 'jamaah':
      return { bg: t.primary, fg: t.onPrimary };
    case 'ontime':
      return { bg: t.primarySoft, fg: t.primary };
    case 'late':
      return { bg: t.sandSoft, fg: t.sand };
    case 'missed':
      return { bg: t.gentleSoft, fg: t.gentle };
  }
}

export function PrayerRow({
  prayer,
  time,
  status,
  onChange,
  upcoming,
}: {
  prayer: PrayerKey;
  time?: Date;
  status?: PrayerStatus;
  onChange: (s: PrayerStatus | undefined) => void;
  upcoming?: boolean;
}) {
  const t = useTheme();
  return (
    <View style={[styles.row, { borderColor: t.border }]}>
      <View style={styles.name}>
        <AppText variant="label">{PRAYER_NAMES[prayer]}</AppText>
        {time ? <AppText variant="caption">{formatTime(time)}</AppText> : null}
      </View>
      <View style={styles.states}>
        {ORDER.map(s => {
          const on = status === s;
          const c = statusColors(s, t);
          return (
            <Pressable
              key={s}
              disabled={upcoming}
              accessibilityRole="radio"
              accessibilityState={{ selected: on, disabled: upcoming }}
              accessibilityLabel={`${PRAYER_NAMES[prayer]}: ${STATUS_LABELS[s]}`}
              onPress={() => onChange(on ? undefined : s)}
              hitSlop={4}
              style={({ pressed }) => [
                styles.pill,
                { backgroundColor: on ? c.bg : 'transparent', borderColor: on ? c.bg : t.border, opacity: upcoming ? 0.35 : pressed ? 0.7 : 1 },
              ]}
            >
              <AppText variant="caption" weight={on ? 'medium' : 'regular'} color={on ? c.fg : t.muted} style={{ fontSize: 12 }}>
                {STATUS_LABELS[s]}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: space.md, borderBottomWidth: StyleSheet.hairlineWidth, gap: space.sm },
  name: { width: 66 },
  states: { flex: 1, flexDirection: 'row', gap: 5 },
  pill: { flex: 1, alignItems: 'center', paddingVertical: 7, borderRadius: radius.pill, borderWidth: 1 },
});
