import type { Biomarker, Patient } from '@prisma/client';

export function toIsoDate(d: Date | null): string | null {
  if (!d) return null;
  return d.toISOString().slice(0, 10);
}

export function mapPatient(p: Patient) {
  return {
    id: p.id,
    name: p.name,
    email: p.email,
    birthDate: toIsoDate(p.birthDate),
    gender: p.gender,
    avatarUrl: p.avatarUrl,
    favorite: p.favorite,
    notes: p.notes,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  };
}

export function mapBiomarker(b: Biomarker) {
  return {
    id: b.id,
    name: b.name,
    value: b.value,
    unit: b.unit,
    referenceMin: b.referenceMin,
    referenceMax: b.referenceMax,
    measuredAt: b.measuredAt.toISOString(),
  };
}

export function mapPatientDetail(p: Patient & { biomarkers: Biomarker[] }) {
  return {
    ...mapPatient(p),
    biomarkers: p.biomarkers.map(mapBiomarker),
  };
}
