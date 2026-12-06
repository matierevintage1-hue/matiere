import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import type { ThemePref } from '@/models/types';

export interface Palette {
  scheme: 'light' | 'dark';
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  muted: string;
  primary: string;
  primarySoft: string;
  onPrimary: string;
  sand: string;
  sandSoft: string;
  /** للحالات «الضعيفة» — لون هادئ، ليس أحمر */
  gentle: string;
  gentleSoft: string;
  /** ألوان مبهجة لكل قسم (بدون أحمر) */
  accent: Record<Accent, string>;
  accentSoft: Record<Accent, string>;
  /** تدرّج البطاقة الرئيسية */
  hero: [string, string];
  shadow: string;
}

export type Accent = 'green' | 'mint' | 'sky' | 'indigo' | 'violet' | 'pink' | 'sun' | 'orange' | 'teal';

// أخضر مشرق مع ألوان مبهجة — بأسلوب نظيف (Apple/Uber). لا أحمر في أي مكان.
const light: Palette = {
  scheme: 'light',
  bg: '#F4F6F3',
  surface: '#FFFFFF',
  surfaceAlt: '#ECF0EA',
  border: '#E3E8E0',
  text: '#0D1A12',
  muted: '#6A776E',
  primary: '#0FA958',
  primarySoft: '#DDF5E7',
  onPrimary: '#FFFFFF',
  sand: '#5E8A55',
  sandSoft: '#E8F1E2',
  gentle: '#8A8F9C',
  gentleSoft: '#ECEDF0',
  accent: { green: '#0FA958', mint: '#10B9A0', sky: '#2E8CF0', indigo: '#5B6CF0', violet: '#9B5DE5', pink: '#EC5FA8', sun: '#F5A300', orange: '#FF8A3D', teal: '#0BA5C4' },
  accentSoft: { green: '#DDF5E7', mint: '#D9F6F0', sky: '#DEEDFD', indigo: '#E4E7FD', violet: '#EFE5FB', pink: '#FCE4F0', sun: '#FFF1CC', orange: '#FFE8D8', teal: '#D8F2F8' },
  hero: ['#12C26A', '#0A8F6C'],
  shadow: '#0D1A12',
};

const dark: Palette = {
  scheme: 'dark',
  bg: '#000000',
  surface: '#14181A',
  surfaceAlt: '#1E2427',
  border: '#262E31',
  text: '#F2F5F1',
  muted: '#8E9A93',
  primary: '#34E089',
  primarySoft: '#123222',
  onPrimary: '#04210F',
  sand: '#A9C79E',
  sandSoft: '#1E2A22',
  gentle: '#A3A8B4',
  gentleSoft: '#24272D',
  accent: { green: '#34E089', mint: '#3EE0C5', sky: '#5AAEFF', indigo: '#8C98FF', violet: '#B98CF5', pink: '#F58CC4', sun: '#FFC53D', orange: '#FFA166', teal: '#3CC8E6' },
  accentSoft: { green: '#123222', mint: '#0F302B', sky: '#132A42', indigo: '#1D2247', violet: '#2A1C3F', pink: '#3A1A2D', sun: '#3A2C08', orange: '#3A2412', teal: '#0E2E37' },
  hero: ['#0E7A4A', '#0B5A52'],
  shadow: '#000000',
};

/** لون مبهج ثابت لكل أيقونة/قسم */
export const ICON_ACCENT: Record<string, Accent> = {
  today: 'green', compass: 'sky', mosque: 'teal', beads: 'violet', quran: 'green', book: 'indigo', hand: 'pink',
  check: 'mint', star: 'sun', chart: 'indigo', widget: 'orange', settings: 'teal', sun: 'sun', moon: 'indigo',
  scale: 'violet', leaf: 'green', location: 'sky', bell: 'orange', heart: 'pink', sparkle: 'sun', play: 'green',
};
export const accentOf = (icon: string): Accent => ICON_ACCENT[icon] ?? 'green';

export const FONTS = {
  regular: 'Rubik_400Regular',
  medium: 'Rubik_500Medium',
  bold: 'Rubik_700Bold',
  display: 'BalooBhaijaan2_700Bold',
  displayHeavy: 'BalooBhaijaan2_800ExtraBold',
  quran: 'ScheherazadeNew_400Regular',
};

const ThemeContext = createContext<Palette>(light);

export function ThemeProvider({ pref, children }: { pref: ThemePref; children: React.ReactNode }) {
  const system = useColorScheme();
  const palette = useMemo(() => {
    const scheme = pref === 'system' ? (system === 'dark' ? 'dark' : 'light') : pref;
    return scheme === 'dark' ? dark : light;
  }, [pref, system]);
  return <ThemeContext.Provider value={palette}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };
export const radius = { sm: 12, md: 16, lg: 24, pill: 999 };

/** ظل ناعم بأسلوب iOS */
export const softShadow = (t: Palette, depth = 1) =>
  t.scheme === 'dark'
    ? {}
    : { shadowColor: t.shadow, shadowOpacity: 0.06 * depth, shadowRadius: 14 * depth, shadowOffset: { width: 0, height: 4 * depth }, elevation: 2 * depth };
