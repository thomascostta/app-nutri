import Constants from 'expo-constants';

import { nutricareBrand } from './nutricare';
import type { BrandId, BrandTokens } from './types';
import { vitalifeBrand } from './vitalife';

const brands: Record<BrandId, BrandTokens> = {
  nutricare: nutricareBrand,
  vitalife: vitalifeBrand,
};

export class BrandResolutionError extends Error {
  readonly brandId: string;

  constructor(brandId: string) {
    super(`Unknown brand: "${brandId}". Expected one of: ${Object.keys(brands).join(', ')}`);
    this.name = 'BrandResolutionError';
    this.brandId = brandId;
  }
}

function isBrandId(value: string): value is BrandId {
  return value in brands;
}

export function resolveBrand(brandId?: string): BrandTokens {
  const fromEnv = process.env.EXPO_PUBLIC_BRAND;
  const fromExtra = Constants.expoConfig?.extra?.brand as string | undefined;
  const raw = (brandId ?? fromEnv ?? fromExtra)?.toLowerCase();

  if (!raw || !isBrandId(raw)) {
    throw new BrandResolutionError(raw ?? '');
  }

  return brands[raw];
}

export type { BrandId, BrandColors, BrandMarkIconProps, BrandTokens } from './types';
