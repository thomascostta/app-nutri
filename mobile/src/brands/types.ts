import type { ComponentType } from 'react';

export type BrandId = 'nutricare' | 'vitalife';

export type BrandMarkIconProps = {
  size: number;
  color: string;
};

export type BrandColors = {
  primary: string;
  primaryMid: string;
  accent: string;
  xLight: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  border: string;
  success: string;
  warning: string;
  error: string;
  errorSoft: string;
  errorBorder: string;
};

export type BrandTokens = {
  id: BrandId;
  displayName: string;
  tagline: string;
  MarkIcon: ComponentType<BrandMarkIconProps>;
  colors: BrandColors;
};
