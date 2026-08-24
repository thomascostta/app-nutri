import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

export function createIconButtonStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      minWidth: 44,
      minHeight: 44,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: theme.borderRadius.full,
    },
  });
}
