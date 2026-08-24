import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

export function createPatientsScreenStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    body: {
      flex: 1,
      paddingHorizontal: theme.spacing.lg,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      paddingTop: theme.spacing.md,
      marginBottom: theme.spacing.lg,
    },
    headerText: {
      flex: 1,
      gap: theme.spacing.xs,
      paddingRight: theme.spacing.md,
    },
    title: {
      ...theme.typography.title,
      fontFamily: theme.fontFamilies.bold,
      fontSize: theme.fontSize['2xl'],
      lineHeight: theme.lineHeight['2xl'],
      color: theme.colors.primary,
    },
    subtitle: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
    },
    addButton: {
      width: 44,
      height: 44,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
    },
    search: {
      marginBottom: theme.spacing.md,
      borderRadius: theme.borderRadius.full,
    },
    filters: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: theme.spacing.sm,
      marginBottom: theme.spacing.sm,
    },
    chip: {
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.sm,
      borderRadius: theme.borderRadius.full,
      borderWidth: 1,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.surface,
    },
    chipActive: {
      backgroundColor: theme.colors.primary,
      borderColor: theme.colors.primary,
    },
    chipLabel: {
      ...theme.typography.label,
      color: theme.colors.primary,
    },
    chipLabelActive: {
      color: theme.colors.surface,
    },
    listWrap: {
      flex: 1,
    },
    listContent: {
      paddingBottom: theme.spacing['2xl'],
    },
    stateWrap: {
      flex: 1,
      alignSelf: 'stretch',
      justifyContent: 'center',
    },
  });
}
