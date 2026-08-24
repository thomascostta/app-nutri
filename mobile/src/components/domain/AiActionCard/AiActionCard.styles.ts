import { StyleSheet } from 'react-native';

import type { AiAction } from '@/schemas/ai-actions.schema';
import type { AppTheme } from '@/theme';

export function createAiActionCardStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      gap: theme.spacing.sm,
      padding: theme.spacing.lg,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.borderRadius.xl,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: theme.colors.border,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: theme.spacing.sm,
    },
    title: {
      ...theme.typography.bodyStrong,
      color: theme.colors.text,
      flex: 1,
    },
    badge: {
      paddingHorizontal: theme.spacing.sm,
      paddingVertical: 2,
      borderRadius: theme.borderRadius.full,
    },
    badgeLabel: {
      ...theme.typography.label,
      fontSize: theme.fontSize.xs,
      lineHeight: theme.lineHeight.xs,
    },
    description: {
      ...theme.typography.caption,
      color: theme.colors.textSecondary,
    },
  });
}

export function resolvePriorityColors(
  theme: AppTheme,
  priority: AiAction['priority'],
): { backgroundColor: string; color: string } {
  switch (priority) {
    case 'high':
      return { backgroundColor: theme.colors.errorSoft, color: theme.colors.error };
    case 'medium':
      return { backgroundColor: `${theme.colors.warning}24`, color: theme.colors.warning };
    default:
      return { backgroundColor: theme.colors.xLight, color: theme.colors.textMuted };
  }
}
