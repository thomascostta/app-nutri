import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

import type { ButtonSize, ButtonVariant } from './Button.types';

export function createButtonStyles(theme: AppTheme) {
  return StyleSheet.create({
    base: {
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      borderRadius: theme.borderRadius.lg,
    },
    sm: {
      minHeight: 36,
      paddingHorizontal: theme.spacing.md,
    },
    md: {
      minHeight: 44,
      paddingHorizontal: theme.spacing.lg,
    },
    lg: {
      minHeight: 52,
      paddingHorizontal: theme.spacing.xl,
    },
    label: {
      ...theme.typography.label,
    },
    labelLg: {
      ...theme.typography.bodyStrong,
    },
  });
}

export function resolveButtonColors(
  theme: AppTheme,
  variant: ButtonVariant,
  disabled: boolean,
): { backgroundColor: string; borderColor: string; borderWidth: number; textColor: string } {
  if (disabled) {
    return {
      backgroundColor: theme.colors.border,
      borderColor: theme.colors.border,
      borderWidth: 0,
      textColor: theme.colors.textMuted,
    };
  }

  switch (variant) {
    case 'secondary':
      return {
        backgroundColor: theme.colors.xLight,
        borderColor: theme.colors.border,
        borderWidth: 1,
        textColor: theme.colors.primary,
      };
    case 'ghost':
      return {
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        borderWidth: 0,
        textColor: theme.colors.primary,
      };
    case 'destructive':
      return {
        backgroundColor: theme.colors.error,
        borderColor: theme.colors.error,
        borderWidth: 0,
        textColor: theme.colors.surface,
      };
    case 'primary':
    default:
      return {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
        borderWidth: 0,
        textColor: theme.colors.surface,
      };
  }
}

export type ButtonSizeKey = ButtonSize;
