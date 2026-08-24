import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';
import type { BiomarkerClinicalStatus } from '@/utils/patient-format';

export function createBiomarkerRowStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing.md,
      paddingVertical: theme.spacing.md,
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: theme.colors.border,
    },
    left: {
      flex: 1,
      gap: theme.spacing['2xs'],
      minWidth: 0,
    },
    name: {
      ...theme.typography.bodyStrong,
      color: theme.colors.text,
    },
    reference: {
      ...theme.typography.caption,
      color: theme.colors.textMuted,
    },
    right: {
      alignItems: 'flex-end',
      gap: theme.spacing.xs,
    },
    valueRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.xs,
    },
    value: {
      ...theme.typography.bodyStrong,
      color: theme.colors.text,
    },
    badge: {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 2,
      borderRadius: theme.borderRadius.sm,
    },
    badgeLabel: {
      ...theme.typography.label,
      fontSize: theme.fontSize.xs,
      lineHeight: theme.lineHeight.xs,
    },
  });
}

export function resolveClinicalColors(
  theme: AppTheme,
  status: BiomarkerClinicalStatus,
): { backgroundColor: string; color: string } {
  switch (status) {
    case 'ok':
      return { backgroundColor: `${theme.colors.success}1F`, color: theme.colors.success };
    case 'attention':
      return { backgroundColor: `${theme.colors.warning}24`, color: theme.colors.warning };
    case 'critical':
      return { backgroundColor: theme.colors.errorSoft, color: theme.colors.error };
    default:
      return { backgroundColor: theme.colors.xLight, color: theme.colors.textMuted };
  }
}

export function resolveTrendColor(theme: AppTheme, trend: 'up' | 'down' | 'stable'): string {
  if (trend === 'up') return theme.colors.error;
  if (trend === 'down') return theme.colors.textSecondary;
  return theme.colors.success;
}
