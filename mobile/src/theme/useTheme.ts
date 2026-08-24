import { createContext, useContext } from 'react';

import type { AppTheme } from './types';

export const ThemeContext = createContext<AppTheme | null>(null);

export function useTheme(): AppTheme {
  const theme = useContext(ThemeContext);
  if (!theme) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return theme;
}
