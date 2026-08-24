import { prisma } from '../config/prisma';

export class NutritionistsRepository {
  findByEmail(email: string) {
    return prisma.nutritionist.findUnique({ where: { email } });
  }

  findById(id: string) {
    return prisma.nutritionist.findUnique({ where: { id } });
  }
}

export const nutritionistsRepository = new NutritionistsRepository();
