import type { Biomarker, Patient } from '@/schemas/patient.schema';

export function ageFromBirthDate(birthDate: string | null, now = new Date()): number | null {
  if (!birthDate) return null;
  const birth = new Date(`${birthDate}T00:00:00`);
  if (Number.isNaN(birth.getTime())) return null;

  let age = now.getFullYear() - birth.getFullYear();
  const monthDiff = now.getMonth() - birth.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && now.getDate() < birth.getDate())) {
    age -= 1;
  }
  return age >= 0 ? age : null;
}

export function formatRelativeUpdated(updatedAt: string, now = new Date()): string {
  const updated = new Date(updatedAt);
  if (Number.isNaN(updated.getTime())) return '—';

  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfUpdated = new Date(updated.getFullYear(), updated.getMonth(), updated.getDate());
  const diffDays = Math.round(
    (startOfToday.getTime() - startOfUpdated.getTime()) / (24 * 60 * 60 * 1000),
  );

  if (diffDays <= 0) return 'hoje';
  if (diffDays === 1) return 'ontem';
  if (diffDays < 7) return `${diffDays} dias`;
  const weeks = Math.floor(diffDays / 7);
  return weeks === 1 ? '1 sem' : `${weeks} sem`;
}

export function formatPatientMeta(patient: Patient, now = new Date()): string {
  const age = ageFromBirthDate(patient.birthDate, now);
  const relative = formatRelativeUpdated(patient.updatedAt, now);
  const parts: string[] = [];
  if (age !== null) parts.push(`${age} anos`);
  parts.push(patient.gender);
  parts.push(`atualizado ${relative}`);
  return parts.join(' • ');
}

export function formatPatientDetailMeta(patient: Patient, now = new Date()): string {
  const age = ageFromBirthDate(patient.birthDate, now);
  const parts: string[] = [];
  if (age !== null) parts.push(`${age} anos`);
  parts.push(patient.gender);
  return parts.join(' · ');
}

export function formatPatientLastConsult(patient: Patient, now = new Date()): string {
  return `Última consulta: ${formatRelativeUpdated(patient.updatedAt, now)}`;
}

export function formatPatientGoal(notes: string | null): string | null {
  if (!notes?.trim()) return null;
  const trimmed = notes.trim();
  return /^meta\s*:/i.test(trimmed) ? trimmed : `Meta: ${trimmed}`;
}

export function formatBiomarkerValue(biomarker: Biomarker): string {
  return `${biomarker.value} ${biomarker.unit}`;
}

export function formatBiomarkerReference(biomarker: Biomarker): string | null {
  const { referenceMin, referenceMax } = biomarker;
  if (referenceMin == null && referenceMax == null) return null;
  if (referenceMin != null && referenceMax != null) {
    return `${referenceMin}–${referenceMax} ${biomarker.unit}`;
  }
  if (referenceMin != null) return `≥ ${referenceMin} ${biomarker.unit}`;
  return `≤ ${referenceMax} ${biomarker.unit}`;
}

export function formatBiomarkerRefLabel(biomarker: Biomarker): string | null {
  const { referenceMin, referenceMax } = biomarker;
  if (referenceMin == null && referenceMax == null) return null;
  if (referenceMin != null && referenceMax != null) return `Ref: ${referenceMin}–${referenceMax}`;
  if (referenceMin != null) return `Ref: ≥ ${referenceMin}`;
  return `Ref: ≤ ${referenceMax}`;
}

export type BiomarkerRangeStatus = 'low' | 'high' | 'in_range' | 'unknown';
export type BiomarkerClinicalStatus = 'ok' | 'attention' | 'critical' | 'unknown';
export type BiomarkerTrend = 'up' | 'down' | 'stable';

const CRITICAL_DEVIATION = 0.25;

export function biomarkerRangeStatus(biomarker: Biomarker): BiomarkerRangeStatus {
  const { value, referenceMin, referenceMax } = biomarker;
  if (referenceMin == null && referenceMax == null) return 'unknown';
  if (referenceMin != null && value < referenceMin) return 'low';
  if (referenceMax != null && value > referenceMax) return 'high';
  return 'in_range';
}

export function biomarkerTrend(biomarker: Biomarker): BiomarkerTrend {
  const range = biomarkerRangeStatus(biomarker);
  if (range === 'high') return 'up';
  if (range === 'low') return 'down';
  return 'stable';
}

export function biomarkerClinicalStatus(biomarker: Biomarker): BiomarkerClinicalStatus {
  const range = biomarkerRangeStatus(biomarker);
  if (range === 'unknown') return 'unknown';
  if (range === 'in_range') return 'ok';

  const bound = range === 'low' ? biomarker.referenceMin : biomarker.referenceMax;
  if (bound == null || bound === 0) return 'attention';
  const deviation = Math.abs(biomarker.value - bound) / Math.abs(bound);
  return deviation >= CRITICAL_DEVIATION ? 'critical' : 'attention';
}
