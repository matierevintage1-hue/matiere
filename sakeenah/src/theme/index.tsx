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
}

// أخضر مشرق مع تدرجات المريمية (sage). لا أحمر في أي مكان.
const light: Palette = {
  scheme: 'light',
  bg: '#F3F6EF',
  surface: '#FFFFFF',
  surfaceAlt: '#E7EEE1',
  border: '#D8E2D0',
  text: '#1E2B22',
  muted: '#6E7F72',
  primary: '#169B54',
  primarySoft: '#DCF0E1',
  onPrimary: '#FFFFFF',
  sand: '#6B8A61',
  sandSoft: '#E6EEDF',
  gentle: '#8A8F9C',
  gentleSoft: '#ECEDF0',
};

const dark: Palette = {
  scheme: 'dark',
  bg: '#0F1712',
  surface: '#17221B',
  surfaceAlt: '#1E2C23',
  border: '#283A2E',
  text: '#E9F0E6',
  muted: '#93A595',
  primary: '#4ADE80',
  primarySoft: '#1C3A27',
  onPrimary: '#08210F',
  sand: '#A9BFA0',
  sandSoft: '#26332A',
  gentle: '#A3A8B4',
  gentleSoft: '#2A2D33',
};

export const FONTS = {
  regular: 'IBMPlexSansArabic_400Regular',
  medium: 'IBMPlexSansArabic_500Medium',
  bold: 'IBMPlexSansArabic_700Bold',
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
export const radius = { sm: 10, md: 14, lg: 20, pill: 999 };
