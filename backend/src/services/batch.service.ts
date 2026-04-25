import { BatchStage } from '@prisma/client';
import { prisma } from '../utils/prisma';

export async function createBatch(data: {
  farmId: string;
  expectedHarvestDate: Date;
  notes?: string;
  userId: string;
  role: string;
}) {
  const farm = await prisma.farm.findFirst({
    where: {
      id: data.farmId,
      isActive: true,
      ...(data.role === 'FARMER' ? { ownerId: data.userId } : {}),
    },
  });
  if (!farm) throw new Error('FARM_NOT_FOUND');

  return prisma.batch.create({
    data: {
      farmId: data.farmId,
      expectedHarvestDate: data.expectedHarvestDate,
      notes: data.notes,
    },
    include: { farm: { select: { id: true, name: true } } },
  });
}

export async function getBatchesByFarm(farmId: string, userId: string, role: string) {
  const farm = await prisma.farm.findFirst({
    where: { id: farmId, isActive: true, ...(role === 'FARMER' ? { ownerId: userId } : {}) },
  });
  if (!farm) throw new Error('FARM_NOT_FOUND');

  return prisma.batch.findMany({
    where: { farmId, isActive: true },
    include: {
      _count: { select: { diseaseDetections: true, sensorReadings: true, alertLogs: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getBatchById(batchId: string, userId: string, role: string) {
  const batch = await prisma.batch.findFirst({
    where: {
      id: batchId,
      isActive: true,
      ...(role === 'FARMER' ? { farm: { ownerId: userId } } : {}),
    },
    include: {
      farm: { select: { id: true, name: true, location: true } },
      diseaseDetections: { orderBy: { detectedAt: 'desc' }, take: 10 },
      sensorReadings: { orderBy: { timestamp: 'desc' }, take: 20 },
      alertLogs: { where: { isRead: false }, orderBy: { createdAt: 'desc' } },
    },
  });
  if (!batch) throw new Error('NOT_FOUND');
  return batch;
}

export async function updateBatchStage(
  batchId: string,
  stage: BatchStage,
  userId: string,
  role: string
) {
  const batch = await prisma.batch.findFirst({
    where: {
      id: batchId,
      isActive: true,
      ...(role === 'FARMER' ? { farm: { ownerId: userId } } : {}),
    },
  });
  if (!batch) throw new Error('NOT_FOUND');

  const [updated] = await prisma.$transaction([
    prisma.batch.update({ where: { id: batchId }, data: { stage } }),
    prisma.alertLog.create({
      data: {
        batchId,
        type: 'STAGE_CHANGE',
        message: `Batch stage updated to ${stage}.`,
      },
    }),
  ]);

  return updated;
}

export async function deleteBatch(batchId: string, userId: string, role: string) {
  const batch = await prisma.batch.findFirst({
    where: {
      id: batchId,
      ...(role === 'FARMER' ? { farm: { ownerId: userId } } : {}),
    },
  });
  if (!batch) throw new Error('NOT_FOUND');

  return prisma.batch.update({ where: { id: batchId }, data: { isActive: false } });
}
