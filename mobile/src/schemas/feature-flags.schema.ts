import { z } from 'zod';

/** Espelha `featureFlagService.getFlags()`. */
export const featureFlagsResponseSchema = z.object({
  ai_actions_enabled: z.boolean(),
  ai_provider_configured: z.boolean(),
});

export type FeatureFlagsResponse = z.infer<typeof featureFlagsResponseSchema>;
