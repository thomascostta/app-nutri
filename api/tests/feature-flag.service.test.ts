import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetEnvCache } from '../src/config/env';
import { FeatureFlagService } from '../src/services/feature-flag.service';
import { AiActionsService } from '../src/services/ai-actions.service';
import { AiUnavailableError } from '../src/utils/errors';

describe('FeatureFlagService', () => {
  afterEach(() => {
    resetEnvCache();
    vi.unstubAllEnvs();
  });

  it('reports AI disabled when flag is false', () => {
    vi.stubEnv('DATABASE_URL', 'postgresql://x');
    vi.stubEnv('JWT_SECRET', 'test-secret-key');
    vi.stubEnv('AI_ACTIONS_ENABLED', 'false');
    vi.stubEnv('LLM_API_KEY', 'some-key');
    resetEnvCache();

    const flags = new FeatureFlagService().getFlags();
    expect(flags.ai_actions_enabled).toBe(false);
    expect(flags.ai_provider_configured).toBe(true);
    expect(new FeatureFlagService().isAiEnabled()).toBe(false);
  });

  it('reports provider not configured when key empty', () => {
    vi.stubEnv('DATABASE_URL', 'postgresql://x');
    vi.stubEnv('JWT_SECRET', 'test-secret-key');
    vi.stubEnv('AI_ACTIONS_ENABLED', 'true');
    vi.stubEnv('LLM_API_KEY', '');
    resetEnvCache();

    const flags = new FeatureFlagService().getFlags();
    expect(flags.ai_provider_configured).toBe(false);
    expect(new FeatureFlagService().isAiEnabled()).toBe(false);
  });
});

describe('AiActionsService', () => {
  afterEach(() => {
    resetEnvCache();
    vi.unstubAllEnvs();
  });

  it('throws 503 when AI disabled without calling Claude', async () => {
    vi.stubEnv('DATABASE_URL', 'postgresql://x');
    vi.stubEnv('JWT_SECRET', 'test-secret-key');
    vi.stubEnv('AI_ACTIONS_ENABLED', 'false');
    vi.stubEnv('LLM_API_KEY', '');
    resetEnvCache();

    const service = new AiActionsService();
    await expect(
      service.generate({
        id: 'p1',
        nutritionistId: 'n1',
        name: 'Test',
        email: null,
        birthDate: null,
        gender: 'F',
        avatarUrl: null,
        favorite: false,
        notes: null,
        createdAt: new Date(),
        updatedAt: new Date(),
        biomarkers: [],
      }),
    ).rejects.toBeInstanceOf(AiUnavailableError);
  });
});
