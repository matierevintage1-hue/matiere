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
  bg: '#FFFFFF',
  surface: '#F3F5F2',
  surfaceAlt: '#E8EBE6',
  border: '#E4E7E2',
  text: '#0F1410',
  muted: '#687068',
  primary: '#0A9E4F',
  primarySoft: '#E2F5E9',
  onPrimary: '#FFFFFF',
  sand: '#4F7A47',
  sandSoft: '#F3F5F2',
  gentle: '#8A8F9C',
  gentleSoft: '#ECEDF0',
  accent: { green: '#0A9E4F', mint: '#0A9E4F', sky: '#0A9E4F', indigo: '#0A9E4F', violet: '#0A9E4F', pink: '#0A9E4F', sun: '#E8A200', orange: '#E8A200', teal: '#0A9E4F' },
  accentSoft: { green: '#E2F5E9', mint: '#E2F5E9', sky: '#E2F5E9', indigo: '#E2F5E9', violet: '#E2F5E9', pink: '#E2F5E9', sun: '#FFF3CF', orange: '#FFF3CF', teal: '#E2F5E9' },
  hero: ['#0A9E4F', '#0A9E4F'],
  shadow: '#0F1410',
};

const dark: Palette = {
  scheme: 'dark',
  bg: '#000000',
  surface: '#141714',
  surfaceAlt: '#1F231F',
  border: '#242824',
  text: '#F3F6F2',
  muted: '#8D978E',
  primary: '#2BD47A',
  primarySoft: '#0F2C1C',
  onPrimary: '#03200F',
  sand: '#A9C79E',
  sandSoft: '#141714',
  gentle: '#A3A8B4',
  gentleSoft: '#24272D',
  accent: { green: '#2BD47A', mint: '#2BD47A', sky: '#2BD47A', indigo: '#2BD47A', violet: '#2BD47A', pink: '#2BD47A', sun: '#FFC233', orange: '#FFC233', teal: '#2BD47A' },
  accentSoft: { green: '#0F2C1C', mint: '#0F2C1C', sky: '#0F2C1C', indigo: '#0F2C1C', violet: '#0F2C1C', pink: '#0F2C1C', sun: '#33280A', orange: '#33280A', teal: '#0F2C1C' },
  hero: ['#0B7F43', '#0B7F43'],
  shadow: '#000000',
};

export const FONTS = {
  regular: 'Rubik_400Regular',
  medium: 'Rubik_500Medium',
  bold: 'Rubik_700Bold',
  display: 'Rubik_700Bold',
  displayHeavy: 'ReemKufi_700Bold',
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
export const radius = { sm: 10, md: 14, lg: 18, pill: 999 };

