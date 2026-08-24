import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable } from 'react-native';

import { useTheme } from '@/theme';

import { createIconButtonStyles } from './IconButton.styles';
import type { IconButtonProps } from './IconButton.types';

export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  disabled = false,
  size = 22,
  color,
}: IconButtonProps) {
  const theme = useTheme();
  const styles = createIconButtonStyles(theme);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.root, { opacity: disabled ? 0.4 : pressed ? 0.7 : 1 }]}
    >
      <Ionicons name={icon} size={size} color={color ?? theme.colors.primary} />
    </Pressable>
  );
}
