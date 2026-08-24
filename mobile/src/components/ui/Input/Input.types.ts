import type { ReactNode } from 'react';
import type { TextInputProps } from 'react-native';

export type InputProps = {
  label?: string;
  helperText?: string;
  errorText?: string;
  /** Visual error state without requiring errorText (e.g. form-level API error). */
  invalid?: boolean;
  disabled?: boolean;
  leftAccessory?: ReactNode;
  rightAccessory?: ReactNode;
} & Omit<TextInputProps, 'editable'>;
