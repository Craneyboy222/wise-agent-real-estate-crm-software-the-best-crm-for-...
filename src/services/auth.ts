import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { AUTH_SECRET, TOKEN_EXPIRATION } from '../config/security';

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(10);
  return bcrypt.hash(password, salt);
};

export const comparePassword = async (password: string, hash: string): Promise<boolean> => {
  return bcrypt.compare(password, hash);
};

export const generateToken = (user: any) => {
  return jwt.sign(user, AUTH_SECRET, { expiresIn: TOKEN_EXPIRATION });
};
