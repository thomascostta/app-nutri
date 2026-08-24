export const featureFlagKeys = {
  all: ['feature-flags'] as const,
  detail: () => [...featureFlagKeys.all, 'detail'] as const,
};
