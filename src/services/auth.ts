import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { SecurityConfig } from '../config/security';

export class AuthService {
  static async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt(SecurityConfig.SALT_ROUNDS);
    return bcrypt.hash(password, salt);
  }

  static async comparePasswords(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  static generateToken(user: any): string {
    return jwt.sign({ id: user.id, role: user.role }, SecurityConfig.JWT_SECRET, { expiresIn: '1h' });
  }
}