import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

export function createInlineAlertStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.lg,
      borderWidth: 1,
      backgroundColor: theme.colors.errorSoft,
      borderColor: theme.colors.errorBorder,
    },
    message: {
      ...theme.typography.caption,
      flex: 1,
      color: theme.colors.error,
    },
  });
}

export const inlineAlertIconSize = 20;
