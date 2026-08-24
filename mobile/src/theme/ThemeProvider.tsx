import { SplashScreen } from 'expo-router';
import { type ReactNode, useMemo } from 'react';

import { BrandResolutionError, resolveBrand } from '@/brands';
import { FatalErrorLayout } from '@/components/states/FatalErrorLayout';
import { SUPPORT_PHONE } from '@/config/support';

import { sharedTokens } from './tokens';
import type { AppTheme } from './types';
import { ThemeContext } from './useTheme';

type ThemeProviderProps = {
  children: ReactNode;
  brandId?: string;
};

export function ThemeProvider({ children, brandId }: ThemeProviderProps) {
  const result = useMemo(() => {
    try {
      const brand = resolveBrand(brandId);
      const theme: AppTheme = {
        ...sharedTokens,
        brand,
        colors: brand.colors,
      };
      return { ok: true as const, theme };
    } catch (error) {
      if (!(error instanceof BrandResolutionError)) {
        throw error;
      }
      return { ok: false as const, error };
    }
  }, [brandId]);

  if (!result.ok) {
    SplashScreen.hide();
    const brandHint = result.error.brandId || 'desconhecida';
    return (
      <FatalErrorLayout
        title="Marca inválida"
        message={`Entre em contato com o suporte ${SUPPORT_PHONE} para resolver o problema. Marca: ${brandHint}`}
      />
    );
  }

  return <ThemeContext.Provider value={result.theme}>{children}</ThemeContext.Provider>;
}
