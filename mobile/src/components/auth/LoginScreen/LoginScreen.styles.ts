import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

const MARK_SIZE = 72;
const MARK_RADIUS = 20;
const SHEET_RADIUS = 28;

export function createLoginScreenStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.colors.xLight,
    },
    flex: {
      flex: 1,
    },
    scroll: {
      flexGrow: 1,
    },
    hero: {
      flexGrow: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: theme.spacing.xl,
      paddingTop: theme.spacing['2xl'],
      paddingBottom: theme.spacing['2xl'],
    },
    mark: {
      width: MARK_SIZE,
      height: MARK_SIZE,
      borderRadius: MARK_RADIUS,
      backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      ...theme.shadows.md,
      shadowColor: theme.colors.primary,
    },
    brandName: {
      fontFamily: theme.fontFamilies.bold,
      fontSize: theme.fontSize['2xl'],
      lineHeight: theme.lineHeight['2xl'],
      color: theme.colors.primary,
      textAlign: 'center',
      marginTop: theme.spacing.lg,
    },
    tagline: {
      ...theme.typography.body,
      color: theme.colors.textMuted,
      textAlign: 'center',
      marginTop: theme.spacing.xs,
    },
    sheet: {
      backgroundColor: theme.colors.surface,
      borderTopLeftRadius: SHEET_RADIUS,
      borderTopRightRadius: SHEET_RADIUS,
      paddingHorizontal: theme.spacing.xl,
      paddingTop: theme.spacing['2xl'],
    },
    title: {
      fontFamily: theme.fontFamilies.bold,
      fontSize: theme.fontSize.xl,
      lineHeight: theme.lineHeight.xl,
      color: theme.colors.text,
    },
    subtitle: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
      marginTop: theme.spacing.xs,
    },
    form: {
      marginTop: theme.spacing.xl,
      gap: theme.spacing.lg,
    },
    field: {
      minHeight: 48,
      backgroundColor: theme.colors.xLight,
      borderColor: theme.colors.xLight,
      borderRadius: theme.borderRadius.lg,
    },
    footer: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
      textAlign: 'center',
      marginTop: theme.spacing.xl,
    },
  });
}

export const loginMarkIconSize = 36;
