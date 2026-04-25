import { Role } from '@prisma/client';
import { prisma } from '../utils/prisma';
import { signToken } from '../utils/jwt';
import { hashPassword, comparePassword } from '../utils/password';

export async function registerUser(data: {
  name: string;
  email: string;
  password: string;
  role?: Role;
}) {
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) throw new Error('EMAIL_TAKEN');

  const hashed = await hashPassword(data.password);

  const user = await prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashed,
      role: data.role ?? 'FARMER',
    },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  const token = signToken({ userId: user.id, role: user.role });
  return { user, token };
}

export async function loginUser(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !user.isActive) throw new Error('INVALID_CREDENTIALS');

  const valid = await comparePassword(password, user.password);
  if (!valid) throw new Error('INVALID_CREDENTIALS');

  const token = signToken({ userId: user.id, role: user.role });
  const { password: _pw, ...safeUser } = user;
  return { user: safeUser, token };
}

export async function getProfile(userId: string) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, role: true, createdAt: true, updatedAt: true },
  });
  if (!user) throw new Error('NOT_FOUND');
  return user;
}
