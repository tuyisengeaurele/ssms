import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import * as FarmService from '../services/farm.service';
import { successResponse, errorResponse } from '../utils/apiResponse';

export async function create(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const { name, location } = req.body;
    const farm = await FarmService.createFarm(req.user!.userId, name, location);
    successResponse(res, farm, 'Farm created.', 201);
  } catch (err) { next(err); }
}

export async function getAll(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const farms = await FarmService.getFarms(req.user!.userId, req.user!.role);
    successResponse(res, farms);
  } catch (err) { next(err); }
}

export async function getOne(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const farm = await FarmService.getFarmById(req.params.id, req.user!.userId, req.user!.role);
    successResponse(res, farm);
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'NOT_FOUND') {
      errorResponse(res, 'Farm not found.', 404); return;
    }
    next(err);
  }
}

export async function update(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const farm = await FarmService.updateFarm(req.params.id, req.user!.userId, req.user!.role, req.body);
    successResponse(res, farm, 'Farm updated.');
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'NOT_FOUND') {
      errorResponse(res, 'Farm not found.', 404); return;
    }
    next(err);
  }
}

export async function remove(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    await FarmService.deleteFarm(req.params.id, req.user!.userId, req.user!.role);
    successResponse(res, null, 'Farm deleted.');
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'NOT_FOUND') {
      errorResponse(res, 'Farm not found.', 404); return;
    }
    next(err);
  }
}
