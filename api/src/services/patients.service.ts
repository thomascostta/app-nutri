import { nutritionistsRepository } from '../repositories/nutritionists.repository';
import { patientsRepository } from '../repositories/patients.repository';
import { ForbiddenError, NotFoundError, UnauthorizedError } from '../utils/errors';
import { mapPatient, mapPatientDetail } from '../utils/mappers';

export class PatientsService {
  async list(nutritionistId: string) {
    const nutritionist = await nutritionistsRepository.findById(nutritionistId);
    if (!nutritionist) {
      throw new UnauthorizedError('Invalid or expired token');
    }
    const rows = await patientsRepository.listByNutritionist(nutritionistId);
    return { data: rows.map(mapPatient) };
  }

  async getOwnedEntity(nutritionistId: string, patientId: string) {
    const patient = await patientsRepository.findById(patientId);
    if (!patient) {
      throw new NotFoundError('Patient not found');
    }
    if (patient.nutritionistId !== nutritionistId) {
      throw new ForbiddenError('Patient belongs to another nutritionist');
    }
    return patient;
  }

  async getById(nutritionistId: string, patientId: string) {
    const patient = await this.getOwnedEntity(nutritionistId, patientId);
    return mapPatientDetail(patient);
  }

  async updateFavorite(nutritionistId: string, patientId: string, favorite: boolean) {
    await this.getOwnedEntity(nutritionistId, patientId);
    const updated = await patientsRepository.updateFavorite(patientId, favorite);
    return mapPatient(updated);
  }
}

export const patientsService = new PatientsService();
