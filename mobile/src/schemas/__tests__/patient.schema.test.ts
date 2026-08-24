import { aiActionsResponseSchema } from '../ai-actions.schema';
import { loginRequestSchema, loginResponseSchema } from '../auth.schema';
import { featureFlagsResponseSchema } from '../feature-flags.schema';
import {
  patientListResponseSchema,
  patientSchema,
  patchPatientRequestSchema,
} from '../patient.schema';

describe('loginRequestSchema', () => {
  it('accepts valid credentials', () => {
    const result = loginRequestSchema.parse({
      email: 'nutri@demo.com',
      password: 'Nutri@123',
    });
    expect(result.email).toBe('nutri@demo.com');
  });

  it('rejects invalid email', () => {
    expect(() => loginRequestSchema.parse({ email: 'bad', password: 'x' })).toThrow();
  });
});

describe('loginResponseSchema', () => {
  it('accepts API login payload', () => {
    const result = loginResponseSchema.parse({
      token: 'jwt-token',
      nutritionist: {
        id: '11111111-1111-1111-1111-111111111111',
        email: 'nutri@demo.com',
        name: 'Demo Nutri',
      },
    });
    expect(result.token).toBe('jwt-token');
  });
});

describe('patientSchema', () => {
  const patient = {
    id: '22222222-2222-2222-2222-222222222222',
    name: 'Ana Souza',
    email: 'ana@example.com',
    birthDate: '1990-01-15',
    gender: 'F',
    avatarUrl: null,
    favorite: true,
    notes: null,
    createdAt: '2026-01-01T00:00:00.000Z',
    updatedAt: '2026-01-02T00:00:00.000Z',
  };

  it('accepts a patient', () => {
    expect(patientSchema.parse(patient).favorite).toBe(true);
  });

  it('accepts list wrapper', () => {
    expect(patientListResponseSchema.parse({ data: [patient] }).data).toHaveLength(1);
  });

  it('accepts accented local-part emails from the API', () => {
    expect(patientSchema.parse({ ...patient, email: 'joão.araujo9@demo.local' }).email).toBe(
      'joão.araujo9@demo.local',
    );
  });
});

describe('patchPatientRequestSchema', () => {
  it('requires favorite boolean', () => {
    expect(patchPatientRequestSchema.parse({ favorite: false })).toEqual({ favorite: false });
    expect(() => patchPatientRequestSchema.parse({})).toThrow();
  });
});

describe('aiActionsResponseSchema', () => {
  it('accepts valid actions', () => {
    const data = aiActionsResponseSchema.parse({
      actions: [
        {
          title: 'Ajustar proteínas',
          description: 'Priorizar no café da manhã',
          priority: 'high',
        },
      ],
    });
    expect(data.actions).toHaveLength(1);
  });

  it('rejects empty actions', () => {
    expect(() => aiActionsResponseSchema.parse({ actions: [] })).toThrow();
  });
});

describe('featureFlagsResponseSchema', () => {
  it('accepts flags payload', () => {
    expect(
      featureFlagsResponseSchema.parse({
        ai_actions_enabled: true,
        ai_provider_configured: false,
      }),
    ).toEqual({
      ai_actions_enabled: true,
      ai_provider_configured: false,
    });
  });
});
