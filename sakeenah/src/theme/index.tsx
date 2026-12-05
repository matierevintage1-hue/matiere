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

// ألوان هادئة: أخضر مريمي وتدرجات رملية. لا أحمر في أي مكان.
const light: Palette = {
  scheme: 'light',
  bg: '#F6F3EC',
  surface: '#FFFFFF',
  surfaceAlt: '#EFEBE1',
  border: '#E4DED0',
  text: '#23302A',
  muted: '#7A857E',
  primary: '#4F7A63',
  primarySoft: '#E1EBE3',
  onPrimary: '#FFFFFF',
  sand: '#B8925A',
  sandSoft: '#F3E8D6',
  gentle: '#8A8F9C',
  gentleSoft: '#ECEDF0',
};

const dark: Palette = {
  scheme: 'dark',
  bg: '#141A17',
  surface: '#1C2420',
  surfaceAlt: '#232D28',
  border: '#2C3832',
  text: '#ECE9E1',
  muted: '#98A39C',
  primary: '#86B89A',
  primarySoft: '#25362D',
  onPrimary: '#10201A',
  sand: '#D4B07A',
  sandSoft: '#352D21',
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
