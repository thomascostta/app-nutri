import type { BrandTokens } from '@/brands';

import type { SharedTokens } from './tokens';

export type AppTheme = SharedTokens & {
  brand: BrandTokens;
  colors: BrandTokens['colors'];
};
