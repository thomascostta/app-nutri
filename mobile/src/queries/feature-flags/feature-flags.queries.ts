import { useQuery } from '@tanstack/react-query';

import * as featureFlagsService from '@/services/feature-flags.service';
import { useAuthStore } from '@/stores';

import { featureFlagKeys } from './feature-flags.keys';

export function useFeatureFlagsQuery() {
  const token = useAuthStore((s) => s.token);

  return useQuery({
    queryKey: featureFlagKeys.detail(),
    queryFn: ({ signal }) => featureFlagsService.getFeatureFlags(signal),
    enabled: Boolean(token),
  });
}
