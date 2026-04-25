import { Response, NextFunction } from 'express';
import { BatchStage } from '@prisma/client';
import { AuthRequest } from '../middleware/auth.middleware';
import * as BatchService from '../services/batch.service';
import { successResponse, errorResponse } from '../utils/apiResponse';

const notFound = (res: Response) => errorResponse(res, 'Batch not found.', 404);

export async function create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const batch = await BatchService.createBatch({ ...req.body, userId: req.user!.userId, role: req.user!.role });
    successResponse(res, batch, 'Batch created.', 201);
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'FARM_NOT_FOUND') { errorResponse(res, 'Farm not found.', 404); return; }
    next(err);
  }
}

export async function getByFarm(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const batches = await BatchService.getBatchesByFarm(req.params.farmId, req.user!.userId, req.user!.role);
    successResponse(res, batches);
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'FARM_NOT_FOUND') { errorResponse(res, 'Farm not found.', 404); return; }
    next(err);
  }
}

export async function getOne(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const batch = await BatchService.getBatchById(req.params.id, req.user!.userId, req.user!.role);
    successResponse(res, batch);
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'NOT_FOUND') { notFound(res); return; }
    next(err);
  }
}

export async function updateStage(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const batch = await BatchService.updateBatchStage(req.params.id, req.body.stage as BatchStage, req.user!.userId, req.user!.role);
    successResponse(res, batch, 'Stage updated.');
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'NOT_FOUND') { notFound(res); return; }
    next(err);
  }
}

export async function remove(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    await BatchService.deleteBatch(req.params.id, req.user!.userId, req.user!.role);
    successResponse(res, null, 'Batch deleted.');
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'NOT_FOUND') { notFound(res); return; }
    next(err);
  }
}
