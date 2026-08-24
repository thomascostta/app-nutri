import type { ComponentProps } from 'react';

import type Ionicons from '@expo/vector-icons/Ionicons';

export type IconButtonProps = {
  icon: ComponentProps<typeof Ionicons>['name'];
  onPress?: () => void;
  accessibilityLabel: string;
  disabled?: boolean;
  size?: number;
  color?: string;
};
