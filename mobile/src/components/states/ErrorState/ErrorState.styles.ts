import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

export const errorIconOuterSize = 72;
export const errorIconInnerSize = 40;

export function createErrorStateStyles(theme: AppTheme) {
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
      width: errorIconOuterSize,
      height: errorIconOuterSize,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.errorSoft,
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
      marginBottom: theme.spacing.sm,
    },
  });
}
