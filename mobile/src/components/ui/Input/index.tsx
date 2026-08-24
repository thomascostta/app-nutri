import { Text, TextInput, View } from 'react-native';

import { useTheme } from '@/theme';

import { createInputStyles } from './Input.styles';
import type { InputProps } from './Input.types';

export function Input({
  label,
  helperText,
  errorText,
  invalid = false,
  disabled = false,
  leftAccessory,
  rightAccessory,
  style,
  ...textInputProps
}: InputProps) {
  const theme = useTheme();
  const styles = createInputStyles(theme);
  const hasError = Boolean(errorText) || invalid;

  return (
    <View style={styles.root}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <View style={styles.fieldWrap}>
        {leftAccessory ? <View style={styles.leftAccessory}>{leftAccessory}</View> : null}
        <TextInput
          {...textInputProps}
          editable={!disabled}
          placeholderTextColor={theme.colors.textMuted}
          style={[
            styles.field,
            leftAccessory ? styles.fieldWithLeftAccessory : null,
            rightAccessory ? styles.fieldWithAccessory : null,
            styles.fieldDefault,
            disabled && styles.fieldDisabled,
            style,
            hasError && styles.fieldError,
          ]}
        />
        {rightAccessory ? <View style={styles.accessory}>{rightAccessory}</View> : null}
      </View>
      {errorText ? (
        <Text style={styles.error}>{errorText}</Text>
      ) : helperText ? (
        <Text style={styles.helper}>{helperText}</Text>
      ) : null}
    </View>
  );
}
