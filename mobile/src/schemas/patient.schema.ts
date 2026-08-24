import { z } from 'zod';

/** Alinhado ao mapper da API (`mapBiomarker` / `mapPatient`). */
export const biomarkerSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  value: z.number(),
  unit: z.string().min(1),
  referenceMin: z.number().nullable(),
  referenceMax: z.number().nullable(),
  measuredAt: z.string().datetime(),
});

export const patientSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  email: z.string().nullable(),
  birthDate: z.string().nullable(),
  gender: z.enum(['F', 'M']),
  avatarUrl: z.string().url().nullable(),
  favorite: z.boolean(),
  notes: z.string().nullable(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const patientDetailSchema = patientSchema.extend({
  biomarkers: z.array(biomarkerSchema),
});

export const patientListResponseSchema = z.object({
  data: z.array(patientSchema),
});

export const patchPatientRequestSchema = z.object({
  favorite: z.boolean(),
});

export type Biomarker = z.infer<typeof biomarkerSchema>;
export type Patient = z.infer<typeof patientSchema>;
export type PatientDetail = z.infer<typeof patientDetailSchema>;
export type PatientListResponse = z.infer<typeof patientListResponseSchema>;
export type PatchPatientRequest = z.infer<typeof patchPatientRequestSchema>;
