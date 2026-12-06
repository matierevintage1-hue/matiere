// ودجت أندرويد (الشاشة الرئيسية). يُرسم من JS عبر react-native-android-widget.
// لا تستورد هذا الملف مباشرة من شاشات التطبيق: المكتبة غير موجودة في Expo Go.
import React from 'react';
import { FlexWidget, TextWidget } from 'react-native-android-widget';
import type { WidgetInfo } from 'react-native-android-widget';
import { formatTime } from '@/lib/dates';
import { dhikrForHour, nextPrayer, type WidgetSnapshot } from '../snapshot';

type Hex = `#${string}`;
const LIGHT = { bg: '#F3F6EF' as Hex, text: '#1E2B22' as Hex, muted: '#6E7F72' as Hex, primary: '#169B54' as Hex, sand: '#6B8A61' as Hex, chip: '#DCF0E1' as Hex };
const DARK = { bg: '#17221B' as Hex, text: '#E9F0E6' as Hex, muted: '#93A595' as Hex, primary: '#4ADE80' as Hex, sand: '#A9BFA0' as Hex, chip: '#1C3A27' as Hex };
const FONT = undefined;
const BOLD = undefined;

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
        <TextWidget text={`${s.lang === 'en' ? 'Sakeenah' : 'سكينة'} · ${s.hijri}`} style={{ fontSize: 11, color: c.muted, fontFamily: FONT, textAlign: s.lang === 'en' ? 'left' : 'right' }} />
        {next ? (
          <>
            <TextWidget text={s.lang === 'en' ? 'Next prayer' : 'الصلاة القادمة'} style={{ fontSize: 12, color: c.primary, fontFamily: FONT, textAlign: s.lang === 'en' ? 'left' : 'right' }} />
            <TextWidget text={`${next.n} ${formatTime(new Date(next.t))}`} style={{ fontSize: wide ? 22 : 18, color: c.text, fontFamily: BOLD, fontWeight: "bold", textAlign: s.lang === 'en' ? 'left' : 'right' }} />
          </>
        ) : (
          <TextWidget text={s.lang === 'en' ? 'Open the app to update prayer times' : 'افتح التطبيق لتحديث المواقيت'} style={{ fontSize: 13, color: c.text, fontFamily: FONT, textAlign: s.lang === 'en' ? 'left' : 'right' }} />
        )}
      </FlexWidget>

      {wide ? (
        <FlexWidget style={{ width: 'match_parent', flexDirection: 'row', justifyContent: 'space-between' }}>
          {[...today].reverse().map(p => (
            <FlexWidget key={p.k} style={{ flexDirection: 'column', alignItems: 'center', backgroundColor: next?.k === p.k && next.t === p.t ? c.chip : c.bg, borderRadius: 10, padding: 4 }}>
              <TextWidget text={p.n} style={{ fontSize: 11, color: c.muted, fontFamily: FONT }} />
              <TextWidget text={formatTime(new Date(p.t)).replace(/ ([صم]|AM|PM)$/, '')} style={{ fontSize: 12, color: c.text, fontFamily: BOLD, fontWeight: "bold" }} />
            </FlexWidget>
          ))}
        </FlexWidget>
      ) : null}

      <TextWidget text={dhikrForHour()} maxLines={1} truncate="END" style={{ width: 'match_parent', fontSize: 13, color: c.sand, fontFamily: FONT, textAlign: s.lang === 'en' ? 'left' : 'right' }} />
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
      <TextWidget text="سكينة" style={{ fontSize: 18, color: c.primary, fontFamily: BOLD, fontWeight: "bold" }} />
      <TextWidget text="افتح التطبيق مرة لتظهر المواقيت" style={{ fontSize: 12, color: c.muted, fontFamily: FONT }} />
    </FlexWidget>
  );
  return { light: make(LIGHT), dark: make(DARK) };
}
