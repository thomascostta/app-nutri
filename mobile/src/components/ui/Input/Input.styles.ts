import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

export function createInputStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      gap: theme.spacing.xs,
    },
    label: {
      ...theme.typography.label,
      color: theme.colors.textSecondary,
    },
    fieldWrap: {
      position: 'relative',
      justifyContent: 'center',
    },
    field: {
      minHeight: 44,
      borderWidth: 1,
      borderRadius: theme.borderRadius.md,
      paddingHorizontal: theme.spacing.md,
      ...theme.typography.body,
      color: theme.colors.text,
      backgroundColor: theme.colors.surface,
    },
    fieldWithAccessory: {
      paddingRight: 48,
    },
    fieldWithLeftAccessory: {
      paddingLeft: 44,
    },
    accessory: {
      position: 'absolute',
      right: 0,
      top: 0,
      bottom: 0,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.sm,
    },
    leftAccessory: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.md,
      zIndex: 1,
    },
    fieldDefault: {
      borderColor: theme.colors.border,
    },
    fieldError: {
      backgroundColor: theme.colors.errorSoft,
      borderColor: theme.colors.error,
      borderWidth: 1,
    },
    fieldDisabled: {
      backgroundColor: theme.colors.xLight,
      color: theme.colors.textMuted,
    },
    helper: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
    },
    error: {
      ...theme.typography.caption,
      color: theme.colors.error,
    },
  });
}
