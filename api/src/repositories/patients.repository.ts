import { prisma } from '../config/prisma';

export class PatientsRepository {
  listByNutritionist(nutritionistId: string) {
    return prisma.patient.findMany({
      where: { nutritionistId },
      orderBy: [{ favorite: 'desc' }, { name: 'asc' }],
    });
  }

  findById(id: string) {
    return prisma.patient.findUnique({
      where: { id },
      include: {
        biomarkers: { orderBy: { measuredAt: 'desc' } },
      },
    });
  }

  updateFavorite(id: string, favorite: boolean) {
    return prisma.patient.update({
      where: { id },
      data: { favorite },
    });
  }
}

export const patientsRepository = new PatientsRepository();
