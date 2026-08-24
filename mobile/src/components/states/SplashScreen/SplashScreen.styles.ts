import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

const MARK_SIZE = 80;
const MARK_RADIUS = 22;
const DOT_SIZE = 8;

export function createSplashScreenStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: theme.colors.xLight,
      paddingHorizontal: theme.spacing.xl,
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
      marginTop: theme.spacing.lg,
      fontSize: theme.fontSize['2xl'],
      lineHeight: theme.lineHeight['2xl'],
      fontWeight: '700',
      color: theme.colors.primary,
      textAlign: 'center',
    },
    tagline: {
      marginTop: theme.spacing.xs,
      fontSize: theme.fontSize.md,
      lineHeight: theme.lineHeight.md,
      color: theme.colors.textMuted,
      textAlign: 'center',
    },
    dots: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.sm,
      marginTop: theme.spacing['3xl'],
    },
    dot: {
      width: DOT_SIZE,
      height: DOT_SIZE,
      borderRadius: DOT_SIZE / 2,
    },
    dotActive: {
      backgroundColor: theme.colors.accent,
    },
    dotIdle: {
      backgroundColor: theme.colors.border,
    },
  });
}

export const splashMarkIconSize = 40;
