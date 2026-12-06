import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { useTheme } from '@/theme';

const LEAF = '#5CC98A';
const LEAF_DARK = '#3FAE6E';
const POT = '#EFCFA6';
const RIM = '#E5BE8E';
const SOIL = '#8C6B50';
const PETAL = '#FFE29A';
const HEART = '#F4A3B4';
const FACE = '#7A5638';

function Leaf({ x, y, a, s = 1, dark }: { x: number; y: number; a: number; s?: number; dark?: boolean }) {
  return <Ellipse cx={0} cy={0} rx={11 * s} ry={5.5 * s} fill={dark ? LEAF_DARK : LEAF} transform={`translate(${x} ${y}) rotate(${a}) translate(${10 * s} 0)`} />;
}

const Sparkle = ({ x, y, s, c }: { x: number; y: number; s: number; c: string }) => (
  <Path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -10 C1.2 -2.4 2.4 -1.2 10 0 C2.4 1.2 1.2 2.4 0 10 C-1.2 2.4 -2.4 1.2 -10 0 C-2.4 -1.2 -1.2 -2.4 0 -10Z" fill={c} />
);

/**
 * زرعة اليوم: ٠ بذرة، ١ برعم صغير … ٥ زهرة متفتحة.
 * لطيفة دائمًا — لا ذبول ولا ألوان «فشل».
 */
export function Plant({ stage, size = 90, sparkle, animate = true, sleepy }: { stage: number; size?: number; sparkle?: boolean; animate?: boolean; sleepy?: boolean }) {
  const t = useTheme();
  const s = Math.max(0, Math.min(5, stage));
  const scale = useRef(new Animated.Value(1)).current;
  const prev = useRef(s);
  useEffect(() => {
    if (animate && s > prev.current) {
      scale.setValue(0.86);
      Animated.spring(scale, { toValue: 1, friction: 4, tension: 120, useNativeDriver: true }).start();
    }
    prev.current = s;
  }, [s, animate, scale]);

  const top = [96, 86, 74, 62, 52, 44][s];
  return (
    <Animated.View style={{ width: size, height: size * (140 / 120), transform: [{ scale }] }}>
      <Svg width="100%" height="100%" viewBox="0 0 120 140">
        {/* الساق والأوراق */}
        {s >= 1 ? <Path d={`M60 98 Q${s >= 3 ? 57 : 60} ${(98 + top) / 2} 60 ${top}`} stroke={LEAF_DARK} strokeWidth={3.2} strokeLinecap="round" fill="none" /> : null}
        {s === 1 ? (
          <G>
            <Leaf x={60} y={top + 2} a={-150} s={0.75} />
            <Leaf x={60} y={top + 2} a={-30} s={0.75} dark />
          </G>
        ) : null}
        {s >= 2 ? (
          <G>
            <Leaf x={60} y={84} a={-160} />
            <Leaf x={60} y={84} a={-20} dark />
          </G>
        ) : null}
        {s >= 3 ? (
          <G>
            <Leaf x={59} y={72} a={-150} s={0.95} dark />
            <Leaf x={59} y={70} a={-30} s={0.95} />
          </G>
        ) : null}
        {s >= 4 ? (
          <G>
            <Leaf x={60} y={60} a={-140} s={0.8} />
            <Leaf x={60} y={59} a={-40} s={0.8} dark />
          </G>
        ) : null}
        {s === 2 || s === 3 ? <Leaf x={60} y={top + 1} a={-90} s={0.6} /> : null}
        {s === 4 ? (
          <G>
            <Ellipse cx={60} cy={47} rx={6.5} ry={9} fill={LEAF} />
            <Ellipse cx={60} cy={42} rx={4} ry={4.5} fill={PETAL} />
          </G>
        ) : null}
        {s === 5 ? (
          <G>
            {[0, 60, 120, 180, 240, 300].map(a => (
              <Ellipse key={a} cx={0} cy={0} rx={7} ry={11} fill={PETAL} transform={`translate(60 38) rotate(${a}) translate(0 -10)`} />
            ))}
            <Circle cx={60} cy={38} r={7.5} fill={HEART} />
          </G>
        ) : null}
        {sparkle && s === 5 ? (
          <G>
            <Sparkle x={92} y={22} s={0.9} c={t.accent.sun} />
            <Sparkle x={28} y={34} s={0.6} c={t.accent.sun} />
          </G>
        ) : null}

        {/* البذرة */}
        {s === 0 ? <Ellipse cx={60} cy={95} rx={4.5} ry={3.2} fill={SOIL} /> : null}

        {/* الأصيص بوجه لطيف */}
        <Ellipse cx={60} cy={100} rx={29} ry={5} fill={SOIL} />
        <Path d="M32 104 H88 L82.5 133 Q81.5 138 76.5 138 H43.5 Q38.5 138 37.5 133 Z" fill={POT} />
        <Rect x={27} y={95} width={66} height={12} rx={6} fill={RIM} />
        {sleepy || s < 5 ? (
          <G>
            <Path d="M48 118 Q51.5 121.5 55 118" stroke={FACE} strokeWidth={2.2} strokeLinecap="round" fill="none" />
            <Path d="M65 118 Q68.5 121.5 72 118" stroke={FACE} strokeWidth={2.2} strokeLinecap="round" fill="none" />
          </G>
        ) : (
          <G>
            <Circle cx={51.5} cy={118.5} r={2.3} fill={FACE} />
            <Circle cx={68.5} cy={118.5} r={2.3} fill={FACE} />
          </G>
        )}
        <Path d={s >= 3 ? 'M55.5 124.5 Q60 129 64.5 124.5' : 'M57 125.5 Q60 127.5 63 125.5'} stroke={FACE} strokeWidth={2} strokeLinecap="round" fill="none" />
        <Ellipse cx={44.5} cy={123.5} rx={4} ry={2.4} fill={HEART} opacity={0.7} />
        <Ellipse cx={75.5} cy={123.5} rx={4} ry={2.4} fill={HEART} opacity={0.7} />
      </Svg>
    </Animated.View>
  );
}
