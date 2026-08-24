/** Shared spacing — grid 4/8 (ARCHITECTURE). */
export const spacing = {
  none: 0,
  '2xs': 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  '2xl': 32,
  '3xl': 48,
} as const;

export const borderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

export const shadows = {
  none: {
    shadowColor: 'transparent',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    shadowRadius: 0,
    elevation: 0,
  },
  sm: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
} as const;

/** Inter only — same for both brands (Figma). */
export const fontFamilies = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 22,
  '2xl': 28,
  '3xl': 34,
} as const;

export const lineHeight = {
  xs: 16,
  sm: 20,
  md: 24,
  lg: 28,
  xl: 30,
  '2xl': 36,
  '3xl': 42,
} as const;

export const typographyVariants = {
  display: {
    fontFamily: fontFamilies.bold,
    fontSize: fontSize['3xl'],
    lineHeight: lineHeight['3xl'],
  },
  title: {
    fontFamily: fontFamilies.semiBold,
    fontSize: fontSize.xl,
    lineHeight: lineHeight.xl,
  },
  subtitle: {
    fontFamily: fontFamilies.medium,
    fontSize: fontSize.lg,
    lineHeight: lineHeight.lg,
  },
  body: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
  },
  bodyStrong: {
    fontFamily: fontFamilies.semiBold,
    fontSize: fontSize.md,
    lineHeight: lineHeight.md,
  },
  caption: {
    fontFamily: fontFamilies.regular,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
  },
  label: {
    fontFamily: fontFamilies.medium,
    fontSize: fontSize.sm,
    lineHeight: lineHeight.sm,
  },
} as const;

export type SharedTokens = {
  spacing: typeof spacing;
  borderRadius: typeof borderRadius;
  shadows: typeof shadows;
  fontFamilies: typeof fontFamilies;
  fontSize: typeof fontSize;
  lineHeight: typeof lineHeight;
  typography: typeof typographyVariants;
};

export const sharedTokens: SharedTokens = {
  spacing,
  borderRadius,
  shadows,
  fontFamilies,
  fontSize,
  lineHeight,
  typography: typographyVariants,
};
