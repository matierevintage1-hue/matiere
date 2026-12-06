import React, { createContext, useContext, useMemo } from 'react';
import { Platform, useColorScheme } from 'react-native';
import type { ColorTheme, ThemePref } from '@/models/types';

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
  bg: '#FFFFFF',
  surface: '#F5F7F4',
  surfaceAlt: '#ECEFEA',
  border: '#E9ECE7',
  text: '#1E2922',
  muted: '#7B857D',
  primary: '#1E9E5A',
  primarySoft: '#EAF6EE',
  onPrimary: '#FFFFFF',
  sand: '#5F8A57',
  sandSoft: '#F5F7F4',
  gentle: '#8A8F9C',
  gentleSoft: '#EEEFF2',
  accent: { green: '#1E9E5A', mint: '#1E9E5A', sky: '#1E9E5A', indigo: '#1E9E5A', violet: '#1E9E5A', pink: '#1E9E5A', sun: '#E9B53C', orange: '#E9B53C', teal: '#1E9E5A' },
  accentSoft: { green: '#EAF6EE', mint: '#EAF6EE', sky: '#EAF6EE', indigo: '#EAF6EE', violet: '#EAF6EE', pink: '#EAF6EE', sun: '#FBF1D9', orange: '#FBF1D9', teal: '#EAF6EE' },
  hero: ['#EAF6EE', '#EAF6EE'],
  shadow: '#1E2922',
};

const dark: Palette = {
  scheme: 'dark',
  bg: '#101412',
  surface: '#1A1F1C',
  surfaceAlt: '#232925',
  border: '#262C28',
  text: '#E8EDE9',
  muted: '#8F9A92',
  primary: '#4CC985',
  primarySoft: '#183324',
  onPrimary: '#0B2415',
  sand: '#A9C79E',
  sandSoft: '#1A1F1C',
  gentle: '#A3A8B4',
  gentleSoft: '#262A30',
  accent: { green: '#4CC985', mint: '#4CC985', sky: '#4CC985', indigo: '#4CC985', violet: '#4CC985', pink: '#4CC985', sun: '#F0C35A', orange: '#F0C35A', teal: '#4CC985' },
  accentSoft: { green: '#183324', mint: '#183324', sky: '#183324', indigo: '#183324', violet: '#183324', pink: '#183324', sun: '#33290F', orange: '#33290F', teal: '#183324' },
  hero: ['#183324', '#183324'],
  shadow: '#000000',
};

// أبيض ووردي — وردي هادئ، ليس أحمر
const pinkLight: Palette = {
  ...light,
  bg: '#FFFFFF',
  surface: '#FBF5F8',
  surfaceAlt: '#F4EAEF',
  border: '#F1E4EA',
  text: '#2B1F25',
  muted: '#8C7A83',
  primary: '#D1538A',
  primarySoft: '#FCE9F1',
  onPrimary: '#FFFFFF',
  sand: '#B0708D',
  sandSoft: '#FBF5F8',
  accent: { ...light.accent, green: '#D1538A' },
  accentSoft: { ...light.accentSoft, green: '#FCE9F1' },
  hero: ['#FCE9F1', '#FCE9F1'],
};

const pinkDark: Palette = {
  ...dark,
  bg: '#141012',
  surface: '#1F181C',
  surfaceAlt: '#2A2126',
  border: '#2F252A',
  text: '#F3EAEF',
  muted: '#A6959E',
  primary: '#F08DB8',
  primarySoft: '#3A1F2D',
  onPrimary: '#2B0E1B',
  sand: '#D9A3BC',
  sandSoft: '#1F181C',
  accent: { ...dark.accent, green: '#F08DB8' },
  accentSoft: { ...dark.accentSoft, green: '#3A1F2D' },
  hero: ['#3A1F2D', '#3A1F2D'],
};

/** خط النظام: SF على آيفون، وخط أندرويد الافتراضي، وخط الجهاز في المتصفح */
const SYSTEM = Platform.select<string | undefined>({
  web: '-apple-system, BlinkMacSystemFont, "SF Arabic", "SF Pro Text", "Segoe UI", "Noto Sans Arabic", Tahoma, sans-serif',
  default: undefined,
});

export const FONTS = {
  regular: SYSTEM,
  medium: SYSTEM,
  bold: SYSTEM,
  display: SYSTEM,
  displayHeavy: SYSTEM,
  quran: 'ScheherazadeNew_400Regular',
};

export const WEIGHTS: Record<keyof typeof FONTS, '400' | '500' | '600' | '700'> = {
  regular: '400',
  medium: '500',
  bold: '600',
  display: '600',
  displayHeavy: '600',
  quran: '400',
};

/** نمط خط جاهز: { fontFamily, fontWeight } */
export const font = (k: keyof typeof FONTS) => ({ fontFamily: FONTS[k], fontWeight: WEIGHTS[k] });

const ThemeContext = createContext<Palette>(light);

export function ThemeProvider({ pref, color = 'green', children }: { pref: ThemePref; color?: ColorTheme; children: React.ReactNode }) {
  const system = useColorScheme();
  const palette = useMemo(() => {
    const scheme = pref === 'system' ? (system === 'dark' ? 'dark' : 'light') : pref;
    if (color === 'pink') return scheme === 'dark' ? pinkDark : pinkLight;
    return scheme === 'dark' ? dark : light;
  }, [pref, color, system]);
  return <ThemeContext.Provider value={palette}>{children}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);

export const space = { xs: 4, sm: 6, md: 10, lg: 16, xl: 20, xxl: 28 };
export const radius = { sm: 10, md: 12, lg: 16, pill: 999 };

