import { ActivityIndicator, Pressable, Text } from 'react-native';

import { useTheme } from '@/theme';

import { createButtonStyles, resolveButtonColors } from './Button.styles';
import type { ButtonProps } from './Button.types';

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  accessibilityLabel,
}: ButtonProps) {
  const theme = useTheme();
  const styles = createButtonStyles(theme);
  const colors = resolveButtonColors(theme, variant, disabled || loading);
  const isDisabled = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[size],
        {
          backgroundColor: colors.backgroundColor,
          borderColor: colors.borderColor,
          borderWidth: colors.borderWidth,
          opacity: pressed && !isDisabled ? 0.9 : 1,
        },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.textColor} />
      ) : (
        <Text style={[size === 'lg' ? styles.labelLg : styles.label, { color: colors.textColor }]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}
