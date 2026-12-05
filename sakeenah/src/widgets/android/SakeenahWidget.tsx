// ودجت أندرويد (الشاشة الرئيسية). يُرسم من JS عبر react-native-android-widget.
// لا تستورد هذا الملف مباشرة من شاشات التطبيق: المكتبة غير موجودة في Expo Go.
import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';
import type { WidgetInfo } from 'react-native-android-widget';
import { formatTime } from '@/lib/dates';
import { dhikrForHour, nextPrayer, type WidgetSnapshot } from '../snapshot';

type Hex = `#${string}`;
const LIGHT = { bg: '#F6F3EC' as Hex, text: '#23302A' as Hex, muted: '#7A857E' as Hex, primary: '#4F7A63' as Hex, sand: '#B8925A' as Hex, chip: '#E1EBE3' as Hex };
const DARK = { bg: '#1C2420' as Hex, text: '#ECE9E1' as Hex, muted: '#98A39C' as Hex, primary: '#86B89A' as Hex, sand: '#D4B07A' as Hex, chip: '#25362D' as Hex };
const FONT = 'IBMPlexSansArabic_400Regular';
const BOLD = 'IBMPlexSansArabic_700Bold';

function View({ s, wide, c }: { s: WidgetSnapshot; wide: boolean; c: typeof LIGHT }) {
  const now = Date.now();
  const next = nextPrayer(s, now);
  const today = s.prayers.slice(0, 5);
  return (
    <FlexWidget
      clickAction="OPEN_APP"
      style={{ height: 'match_parent', width: 'match_parent', backgroundColor: c.bg, borderRadius: 22, padding: 14, flexDirection: 'column', justifyContent: 'space-between' }}
    >
      <FlexWidget style={{ width: 'match_parent', flexDirection: 'column', alignItems: 'flex-end' }}>
        <TextWidget text={`سكينة · ${s.hijri}`} style={{ fontSize: 11, color: c.muted, fontFamily: FONT, textAlign: 'right' }} />
        {next ? (
          <>
            <TextWidget text="الصلاة القادمة" style={{ fontSize: 12, color: c.primary, fontFamily: FONT, textAlign: 'right' }} />
            <TextWidget text={`${next.n} ${formatTime(new Date(next.t))}`} style={{ fontSize: wide ? 22 : 18, color: c.text, fontFamily: BOLD, textAlign: 'right' }} />
          </>
        ) : (
          <TextWidget text="افتح التطبيق لتحديث المواقيت" style={{ fontSize: 13, color: c.text, fontFamily: FONT, textAlign: 'right' }} />
        )}
      </FlexWidget>

      {wide ? (
        <FlexWidget style={{ width: 'match_parent', flexDirection: 'row', justifyContent: 'space-between' }}>
          {[...today].reverse().map(p => (
            <FlexWidget key={p.k} style={{ flexDirection: 'column', alignItems: 'center', backgroundColor: next?.k === p.k && next.t === p.t ? c.chip : c.bg, borderRadius: 10, padding: 4 }}>
              <TextWidget text={p.n} style={{ fontSize: 11, color: c.muted, fontFamily: FONT }} />
              <TextWidget text={formatTime(new Date(p.t)).replace(/ [صم]$/, '')} style={{ fontSize: 12, color: c.text, fontFamily: BOLD }} />
            </FlexWidget>
          ))}
        </FlexWidget>
      ) : null}

      <TextWidget text={dhikrForHour()} maxLines={1} truncate="END" style={{ width: 'match_parent', fontSize: 13, color: c.sand, fontFamily: FONT, textAlign: 'right' }} />
    </FlexWidget>
  );
}

export function renderSakeenahWidget(s: WidgetSnapshot, info: Pick<WidgetInfo, 'width'>) {
  const wide = info.width >= 220;
  return { light: <View s={s} wide={wide} c={LIGHT} />, dark: <View s={s} wide={wide} c={DARK} /> };
}

export function renderEmptyWidget() {
  const make = (c: typeof LIGHT) => (
    <FlexWidget clickAction="OPEN_APP" style={{ height: 'match_parent', width: 'match_parent', backgroundColor: c.bg, borderRadius: 22, padding: 14, justifyContent: 'center', alignItems: 'center' }}>
      <TextWidget text="سكينة" style={{ fontSize: 18, color: c.primary, fontFamily: BOLD }} />
      <TextWidget text="افتح التطبيق مرة لتظهر المواقيت" style={{ fontSize: 12, color: c.muted, fontFamily: FONT }} />
    </FlexWidget>
  );
  return { light: make(LIGHT), dark: make(DARK) };
}
