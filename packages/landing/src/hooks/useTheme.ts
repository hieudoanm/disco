'use client';

import { useEffect, useState } from 'react';

export type Theme = 'disco-light' | 'disco-dark';

const THEME_KEY = 'disco:theme';
const DEFAULT_THEME: Theme = 'disco-dark';

const readStoredTheme = (): Theme => {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    return raw === 'disco-light' || raw === 'disco-dark' ? raw : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
};

export const useTheme = (): { theme: Theme; toggleTheme: () => void } => {
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);

  useEffect(() => {
    setTheme(readStoredTheme());
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  return {
    theme,
    toggleTheme: () =>
      setTheme((current) =>
        current === 'disco-dark' ? 'disco-light' : 'disco-dark'
      ),
  };
};
