import { Platform, StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

export function createPatientDetailScreenStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    listWrap: {
      flex: 1,
    },
    listHeader: {
      gap: theme.spacing.xl,
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.sm,
      marginBottom: theme.spacing.md,
    },
    biomarkersList: {
      flex: 1,
    },
    content: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.lg,
    },
    footerSection: {
      flexShrink: 1,
      gap: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      paddingTop: theme.spacing.lg,
      paddingBottom: theme.spacing.md,
      backgroundColor: theme.colors.background,
      borderTopWidth: StyleSheet.hairlineWidth,
      borderTopColor: theme.colors.border,
    },
    footerSectionOpen: {
      zIndex: 2,
      borderTopWidth: 0,
      ...theme.shadows.md,
      shadowOffset: { width: 0, height: -6 },
      shadowRadius: 16,
      shadowOpacity: 0.14,
      // No Android a elevation desenha sombra em todo o contorno; o scrim já separa o painel.
      elevation: Platform.select({ android: 4, default: 0 }),
    },
    footerScrim: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 0,
      height: 28,
      zIndex: 1,
    },
    sectionTitle: {
      ...theme.typography.label,
      fontFamily: theme.fontFamilies.semiBold,
      color: theme.colors.text,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
    },
    empty: {
      ...theme.typography.body,
      color: theme.colors.textMuted,
    },
    generateButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.sm,
      minHeight: 52,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primary,
    },
    generateLabel: {
      ...theme.typography.bodyStrong,
      color: theme.colors.surface,
    },
    stateCard: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.md,
      paddingVertical: theme.spacing['2xl'],
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.xl,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.colors.border,
    },
    analyzingText: {
      ...theme.typography.body,
      color: theme.colors.textSecondary,
    },
    dots: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    dot: {
      width: 8,
      height: 8,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primary,
    },
    unavailableCard: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.xs,
      paddingVertical: theme.spacing['2xl'],
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: theme.colors.xLight,
      borderRadius: theme.borderRadius.xl,
      borderWidth: 1,
      borderStyle: 'dashed',
      borderColor: theme.colors.border,
    },
    unavailableTitle: {
      ...theme.typography.bodyStrong,
      color: theme.colors.text,
      textAlign: 'center',
    },
    unavailableSubtitle: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
      textAlign: 'center',
    },
    actionsScroll: {
      flexGrow: 0,
    },
    actionsList: {
      gap: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
    },
  });
}
