import {
  featureFlagsResponseSchema,
  type FeatureFlagsResponse,
} from '@/schemas/feature-flags.schema';

import { apiRoutes } from './api-routes';
import { http } from './http';

export async function getFeatureFlags(signal?: AbortSignal): Promise<FeatureFlagsResponse> {
  const { data } = await http.get<unknown>(apiRoutes.featureFlags, { signal });
  return featureFlagsResponseSchema.parse(data);
}

export function isAiActionsAvailable(flags: FeatureFlagsResponse): boolean {
  return flags.ai_actions_enabled && flags.ai_provider_configured;
}
