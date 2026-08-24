import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';

import type { BrandMarkIconProps } from '../types';

export function MarkIcon({ size, color }: BrandMarkIconProps) {
  return <MaterialCommunityIcons name="water" size={size} color={color} />;
}
