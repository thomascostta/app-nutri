import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

export function createPatientHeaderStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      gap: theme.spacing.lg,
    },
    nav: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    navSide: {
      width: 44,
      height: 44,
      alignItems: 'center',
      justifyContent: 'center',
    },
    navButton: {
      width: 44,
      height: 44,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
      ...theme.shadows.sm,
    },
    navTitle: {
      ...theme.typography.bodyStrong,
      color: theme.colors.text,
      textAlign: 'center',
      flex: 1,
      paddingHorizontal: theme.spacing.sm,
    },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.lg,
      ...theme.shadows.md,
    },
    identity: {
      flex: 1,
      gap: theme.spacing.xs,
      minWidth: 0,
    },
    name: {
      ...theme.typography.bodyStrong,
      fontSize: theme.fontSize.lg,
      lineHeight: theme.lineHeight.lg,
      color: theme.colors.text,
    },
    meta: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
    },
    goalBadge: {
      alignSelf: 'flex-start',
      maxWidth: '100%',
      marginTop: theme.spacing['2xs'],
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: theme.spacing['2xs'],
      borderRadius: theme.borderRadius.lg,
      backgroundColor: `${theme.colors.success}1A`,
    },
    goalText: {
      ...theme.typography.label,
      fontSize: theme.fontSize.xs,
      lineHeight: theme.lineHeight.xs,
      color: theme.colors.success,
    },
  });
}
