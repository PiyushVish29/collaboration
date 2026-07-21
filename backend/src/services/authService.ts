import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Types } from 'mongoose';
import { env } from '../config/env';
import { LoginInput, SignupInput, SafeUser, User } from '../types/user';

const users: User[] = [];

const toSafeUser = (user: User): SafeUser => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const createUserId = () => new Types.ObjectId().toString();

export const authService = {
  register: async (input: SignupInput): Promise<{ user: SafeUser; token: string }> => {
    const existing = users.find((u) => u.email === input.email);
    if (existing) {
      const error: any = new Error('Email already registered');
      error.statusCode = 409;
      throw error;
    }

    const passwordHash = await bcrypt.hash(input.password, 10);
    const user: User = {
      id: createUserId(),
      name: input.name,
      email: input.email,
      passwordHash,
      role: input.role || 'member',
    };

    users.push(user);

    const token = jwt.sign({ sub: user.id, role: user.role }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
    });

    return { user: toSafeUser(user), token };
  },

  login: async (input: LoginInput): Promise<{ user: SafeUser; token: string }> => {
    const user = users.find((u) => u.email === input.email);
    if (!user) {
      const error: any = new Error('Invalid credentials');
      error.statusCode = 401;
      throw error;
    }

    const isValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!isValid) {
      const error: any = new Error('Invalid credentials');
      error.statusCode = 401;
      throw error;
    }

    const token = jwt.sign({ sub: user.id, role: user.role }, env.jwtSecret, {
      expiresIn: env.jwtExpiresIn as jwt.SignOptions['expiresIn'],
    });

    return { user: toSafeUser(user), token };
  },

  findById: (id: string): User | undefined => users.find((u) => u.id === id),
};
