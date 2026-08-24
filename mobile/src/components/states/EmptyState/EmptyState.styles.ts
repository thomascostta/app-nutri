import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

export const emptyIconOuterSize = 72;
export const emptyIconInnerSize = 32;

export function createEmptyStateStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing.xl,
      backgroundColor: theme.colors.background,
      gap: theme.spacing.md,
    },
    iconOuter: {
      width: emptyIconOuterSize,
      height: emptyIconOuterSize,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.xLight,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.sm,
    },
    title: {
      ...theme.typography.title,
      fontFamily: theme.fontFamilies.bold,
      color: theme.colors.text,
      textAlign: 'center',
    },
    message: {
      ...theme.typography.body,
      color: theme.colors.textMuted,
      textAlign: 'center',
    },
  });
}
