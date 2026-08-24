import { aiActionsResponseSchema, type AiActionsResponse } from '@/schemas/ai-actions.schema';
import {
  patientDetailSchema,
  patientListResponseSchema,
  patientSchema,
  patchPatientRequestSchema,
  type PatchPatientRequest,
  type Patient,
  type PatientDetail,
  type PatientListResponse,
} from '@/schemas/patient.schema';

import { apiRoutes } from './api-routes';
import { http } from './http';

const AI_ACTIONS_TIMEOUT_MS = 60_000;

export async function listPatients(signal?: AbortSignal): Promise<PatientListResponse> {
  const { data } = await http.get<unknown>(apiRoutes.patients, { signal });
  return patientListResponseSchema.parse(data);
}

export async function getPatient(id: string, signal?: AbortSignal): Promise<PatientDetail> {
  const { data } = await http.get<unknown>(apiRoutes.patient(id), { signal });
  return patientDetailSchema.parse(data);
}

export async function patchPatient(id: string, input: PatchPatientRequest): Promise<Patient> {
  const body = patchPatientRequestSchema.parse(input);
  const { data } = await http.patch<unknown>(apiRoutes.patient(id), body);
  return patientSchema.parse(data);
}

export async function generateAiActions(
  id: string,
  signal?: AbortSignal,
): Promise<AiActionsResponse> {
  const { data } = await http.post<unknown>(apiRoutes.patientAiActions(id), undefined, {
    timeout: AI_ACTIONS_TIMEOUT_MS,
    signal,
  });
  return aiActionsResponseSchema.parse(data);
}
