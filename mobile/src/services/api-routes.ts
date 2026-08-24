/** Paths da API compartilhados entre services e interceptors. */
export const apiRoutes = {
  login: '/api/auth/login',
  featureFlags: '/api/feature-flags',
  patients: '/api/patients',
  patient: (id: string) => `/api/patients/${id}`,
  patientAiActions: (id: string) => `/api/patients/${id}/ai-actions`,
} as const;
