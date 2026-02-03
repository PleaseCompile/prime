import { useState, useCallback } from 'react';
import type { ThemeType, Theme } from '@/types/theme';
import { THEMES, DEFAULT_THEME } from '@/types/theme';

const STORAGE_KEY = 'pm-simulator-theme';

export function useTheme() {
  const [currentTheme, setCurrentTheme] = useState<ThemeType>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(STORAGE_KEY) as ThemeType;
      return saved && THEMES[saved] ? saved : DEFAULT_THEME;
    }
    return DEFAULT_THEME;
  });

  const theme: Theme = THEMES[currentTheme];

  const setTheme = useCallback((themeType: ThemeType) => {
    setCurrentTheme(themeType);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, themeType);
    }
  }, []);

  const cycleTheme = useCallback(() => {
    const themes: ThemeType[] = ['classic', 'neon', 'pastel'];
    const currentIndex = themes.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  }, [currentTheme, setTheme]);

  return {
    theme,
    currentTheme,
    setTheme,
    cycleTheme,
    themes: THEMES
  };
}
