import { StyleSheet } from 'react-native';

import { borderRadius, spacing, typographyVariants } from '@/theme/tokens';

/** Neutral palette — not Nutricare/VitaLife. */
const colors = {
  background: '#F5F5F5',
  text: '#1A1A1A',
  textSecondary: '#5C5C5C',
  buttonBackground: '#1A1A1A',
  buttonText: '#FFFFFF',
} as const;

export function createFatalErrorLayoutStyles() {
  return StyleSheet.create({
    root: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: spacing.xl,
      backgroundColor: colors.background,
    },
    title: {
      ...typographyVariants.title,
      color: colors.text,
      textAlign: 'center',
    },
    message: {
      ...typographyVariants.body,
      color: colors.textSecondary,
      textAlign: 'center',
      marginTop: spacing.sm,
      marginBottom: spacing.xl,
    },
    retry: {
      minHeight: 48,
      paddingHorizontal: spacing.xl,
      borderRadius: borderRadius.md,
      backgroundColor: colors.buttonBackground,
      alignItems: 'center',
      justifyContent: 'center',
    },
    retryLabel: {
      ...typographyVariants.label,
      color: colors.buttonText,
    },
  });
}
