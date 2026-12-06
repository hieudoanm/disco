'use client';

import { useEffect, useSyncExternalStore } from 'react';

export type Theme = 'disco-light' | 'disco-dark';

const THEME_KEY = 'disco:theme';
const THEME_EVENT = 'disco:theme-change';
const DEFAULT_THEME: Theme = 'disco-dark';

const readStoredTheme = (): Theme => {
  try {
    const raw = window.localStorage.getItem(THEME_KEY);
    return raw === 'disco-light' || raw === 'disco-dark' ? raw : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
};

const subscribeTheme = (onChange: () => void): (() => void) => {
  window.addEventListener('storage', onChange);
  window.addEventListener(THEME_EVENT, onChange);
  return () => {
    window.removeEventListener('storage', onChange);
    window.removeEventListener(THEME_EVENT, onChange);
  };
};

export const useTheme = (): { theme: Theme; toggleTheme: () => void } => {
  const theme = useSyncExternalStore(
    subscribeTheme,
    readStoredTheme,
    () => DEFAULT_THEME
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return {
    theme,
    toggleTheme: () => {
      const next: Theme = theme === 'disco-dark' ? 'disco-light' : 'disco-dark';
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch {
        // ignore storage errors
      }
      window.dispatchEvent(new Event(THEME_EVENT));
    },
  };
};
