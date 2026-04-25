import { prisma } from '../utils/prisma';

export async function createFarm(ownerId: string, name: string, location: string) {
  return prisma.farm.create({
    data: { name, location, ownerId },
    include: { owner: { select: { id: true, name: true, email: true } } },
  });
}

export async function getFarms(userId: string, role: string) {
  const where = role === 'FARMER' ? { ownerId: userId, isActive: true } : { isActive: true };
  return prisma.farm.findMany({
    where,
    include: {
      owner: { select: { id: true, name: true, email: true } },
      _count: { select: { batches: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getFarmById(farmId: string, userId: string, role: string) {
  const farm = await prisma.farm.findFirst({
    where: {
      id: farmId,
      isActive: true,
      ...(role === 'FARMER' ? { ownerId: userId } : {}),
    },
    include: {
      owner: { select: { id: true, name: true, email: true } },
      batches: { where: { isActive: true }, orderBy: { createdAt: 'desc' } },
    },
  });
  if (!farm) throw new Error('NOT_FOUND');
  return farm;
}

export async function updateFarm(
  farmId: string,
  userId: string,
  role: string,
  data: { name?: string; location?: string }
) {
  const farm = await prisma.farm.findFirst({
    where: { id: farmId, ...(role === 'FARMER' ? { ownerId: userId } : {}) },
  });
  if (!farm) throw new Error('NOT_FOUND');

  return prisma.farm.update({ where: { id: farmId }, data });
}

export async function deleteFarm(farmId: string, userId: string, role: string) {
  const farm = await prisma.farm.findFirst({
    where: { id: farmId, ...(role === 'FARMER' ? { ownerId: userId } : {}) },
  });
  if (!farm) throw new Error('NOT_FOUND');

  return prisma.farm.update({ where: { id: farmId }, data: { isActive: false } });
}
