import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { loadEnv } from '../config/env';
import { nutritionistsRepository } from '../repositories/nutritionists.repository';
import type { LoginBody } from '../schemas/auth.schema';
import { UnauthorizedError } from '../utils/errors';

export class AuthService {
  async login(body: LoginBody) {
    const nutri = await nutritionistsRepository.findByEmail(body.email.toLowerCase());
    if (!nutri) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const ok = await bcrypt.compare(body.password, nutri.passwordHash);
    if (!ok) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const env = loadEnv();
    const token = jwt.sign(
      { sub: nutri.id, email: nutri.email },
      env.JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN } as jwt.SignOptions,
    );

    return {
      token,
      nutritionist: {
        id: nutri.id,
        email: nutri.email,
        name: nutri.name,
      },
    };
  }
}

export const authService = new AuthService();
