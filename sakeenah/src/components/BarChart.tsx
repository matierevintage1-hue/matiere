import React, { useState } from 'react';
import { View, type LayoutChangeEvent } from 'react-native';
import Svg, { Line, Rect, Text as SvgText } from 'react-native-svg';
import { FONTS, useTheme } from '@/theme';

export interface Bar {
  label: string;
  value: number | null; // null = لا بيانات
  highlight?: boolean;
}

/** مخطط أعمدة بسيط من 0 إلى 100 — يُرسم من اليمين لليسار (الأقدم يمينًا) */
export function BarChart({ bars, height = 160, showLabels = true }: { bars: Bar[]; height?: number; showLabels?: boolean }) {
  const t = useTheme();
  const [w, setW] = useState(0);
  const onLayout = (e: LayoutChangeEvent) => setW(e.nativeEvent.layout.width);
  const labelH = showLabels ? 22 : 4;
  const chartH = height - labelH;
  const n = bars.length;
  const slot = n ? w / n : 0;
  const barW = Math.max(3, Math.min(26, slot * 0.6));

  return (
    <View onLayout={onLayout} style={{ height, width: '100%' }}>
      {w > 0 ? (
        <Svg width={w} height={height}>
          {[0.5, 1].map(f => (
            <Line key={f} x1={0} x2={w} y1={chartH - chartH * f + 1} y2={chartH - chartH * f + 1} stroke={t.border} strokeDasharray="3 5" strokeWidth={1} />
          ))}
          {bars.map((b, i) => {
            // RTL: العنصر الأول (الأقدم) على اليمين
            const cx = w - slot * i - slot / 2;
            const v = b.value ?? 0;
            const h = b.value == null ? 3 : Math.max(3, (v / 100) * (chartH - 4));
            return (
              <React.Fragment key={i}>
                <Rect
                  x={cx - barW / 2}
                  y={chartH - h}
                  width={barW}
                  height={h}
                  rx={Math.min(6, barW / 2)}
                  fill={b.value == null ? t.surfaceAlt : b.highlight ? t.sand : t.primary}
                  opacity={b.value == null ? 1 : 0.9}
                />
                {showLabels && b.label ? (
                  <SvgText x={cx} y={height - 5} fontSize={10.5} fill={t.muted} textAnchor="middle" fontFamily={FONTS.regular}>
                    {b.label}
                  </SvgText>
                ) : null}
              </React.Fragment>
            );
          })}
        </Svg>
      ) : null}
    </View>
  );
}
