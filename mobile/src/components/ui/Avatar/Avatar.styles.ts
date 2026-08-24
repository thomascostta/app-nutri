import { StyleSheet } from 'react-native';

import type { AppTheme } from '@/theme';

import type { AvatarSize } from './Avatar.types';

const sizeMap: Record<AvatarSize, number> = {
  sm: 32,
  md: 40,
  lg: 64,
};

export function createAvatarStyles(theme: AppTheme, size: AvatarSize) {
  const dimension = sizeMap[size];
  return StyleSheet.create({
    root: {
      width: dimension,
      height: dimension,
      borderRadius: theme.borderRadius.full,
      backgroundColor: theme.colors.xLight,
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
    },
    image: {
      width: dimension,
      height: dimension,
    },
    initials: {
      ...theme.typography.label,
      fontFamily: theme.fontFamilies.semiBold,
      color: theme.colors.primary,
      fontSize: size === 'lg' ? theme.fontSize.lg : theme.fontSize.sm,
    },
  });
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}
