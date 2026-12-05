import React from 'react';
import Svg, { Circle, Path } from 'react-native-svg';
import { useTheme } from '@/theme';

// أيقونات خطية بسيطة (24×24)
const PATHS: Record<string, string[]> = {
  briefcase: ['M4 8h16v11H4z', 'M9 8V5h6v3', 'M4 13h16'],
  book: ['M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z', 'M12 6v14'],
  run: ['M13 4.5a1.5 1.5 0 100 .1', 'M7 21l3-6 3 2v4', 'M10 15l1-5 4 3 3-1', 'M8 10l3-2'],
  heart: ['M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z'],
  food: ['M7 3v8a2 2 0 002 2v8', 'M5 3v5a2 2 0 002 2', 'M11 3v5a2 2 0 01-2 2', 'M17 3c-2 0-3 3-3 6s1 4 3 4v8'],
  moon: ['M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z'],
  sun: ['M12 7a5 5 0 100 10 5 5 0 000-10z', 'M12 2v2', 'M12 20v2', 'M4.9 4.9l1.4 1.4', 'M17.7 17.7l1.4 1.4', 'M2 12h2', 'M20 12h2', 'M4.9 19.1l1.4-1.4', 'M17.7 6.3l1.4-1.4'],
  people: ['M9 11a3 3 0 100-6 3 3 0 000 6z', 'M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6', 'M16 11a2.5 2.5 0 100-5', 'M18 14c2 .7 3 2.6 3 5'],
  hand: ['M7 12V6a1.5 1.5 0 013 0v5', 'M10 11V4.5a1.5 1.5 0 013 0V11', 'M13 11V5.5a1.5 1.5 0 013 0V13', 'M16 13v-2a1.5 1.5 0 013 0v4a6 6 0 01-6 6h-1a6 6 0 01-5-2.7L4 14a1.5 1.5 0 012.5-1.6L7 13'],
  sparkle: ['M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z'],
  check: ['M5 12.5l4.5 4.5L19 7.5'],
  today: ['M4 6h16v14H4z', 'M4 10h16', 'M9 3v4', 'M15 3v4'],
  scale: ['M12 4v16', 'M6 20h12', 'M4 8h16', 'M6 8l-3 6a3 3 0 006 0z', 'M18 8l-3 6a3 3 0 006 0z'],
  chart: ['M4 20h16', 'M7 16v-4', 'M12 16V8', 'M17 16v-7'],
  settings: ['M12 9a3 3 0 100 6 3 3 0 000-6z', 'M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z'],
  quran: ['M5 4h11a3 3 0 013 3v13H8a3 3 0 01-3-3z', 'M5 17a3 3 0 013-3h11'],
  bell: ['M6 16V11a6 6 0 0112 0v5l2 2H4z', 'M10 21h4'],
  leaf: ['M5 19c0-8 6-14 15-14 0 9-6 15-14 15', 'M5 19l7-7'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  close: ['M6 6l12 12', 'M18 6L6 18'],
  location: ['M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z', 'M12 7.5a2 2 0 100 4 2 2 0 000-4z'],
  flame: ['M12 21a6 6 0 006-6c0-4-3-6-4-10-2 2-3 3.5-3 6-1-1-1.5-2-1.5-3C7.5 10 6 12.5 6 15a6 6 0 006 6z'],
  chevron: ['M15 6l-6 6 6 6'],
};

export function Icon({ name, size = 22, color, strokeWidth = 1.7 }: { name: string; size?: number; color?: string; strokeWidth?: number }) {
  const t = useTheme();
  const c = color ?? t.text;
  const paths = PATHS[name] ?? PATHS.sparkle;
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {name === 'run' ? <Circle cx={14} cy={4.5} r={1.6} stroke={c} strokeWidth={strokeWidth} /> : null}
      {paths.map((d, i) =>
        name === 'run' && i === 0 ? null : (
          <Path key={i} d={d} stroke={c} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
        ),
      )}
    </Svg>
  );
}
