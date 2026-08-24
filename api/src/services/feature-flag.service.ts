import { loadEnv } from '../config/env';

export class FeatureFlagService {
  getFlags() {
    const env = loadEnv();
    return {
      ai_actions_enabled: env.AI_ACTIONS_ENABLED,
      ai_provider_configured: Boolean(env.LLM_API_KEY?.trim()),
    };
  }

  isAiEnabled(): boolean {
    const flags = this.getFlags();
    return flags.ai_actions_enabled && flags.ai_provider_configured;
  }
}

export const featureFlagService = new FeatureFlagService();
