import { Request, Response, NextFunction } from 'express';
import { Role } from '@prisma/client';
import { registerUser, loginUser, getProfile } from '../services/auth.service';
import { successResponse, errorResponse } from '../utils/apiResponse';
import { AuthRequest } from '../middleware/auth.middleware';

export async function register(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { name, email, password, role } = req.body;
    const result = await registerUser({ name, email, password, role: role as Role });
    successResponse(res, result, 'Account created successfully.', 201);
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'EMAIL_TAKEN') {
      errorResponse(res, 'An account with this email already exists.', 409);
      return;
    }
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password } = req.body;
    const result = await loginUser(email, password);
    successResponse(res, result, 'Logged in successfully.');
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'INVALID_CREDENTIALS') {
      errorResponse(res, 'Invalid email or password.', 401);
      return;
    }
    next(err);
  }
}

export async function profile(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await getProfile(req.user!.userId);
    successResponse(res, user);
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'NOT_FOUND') {
      errorResponse(res, 'User not found.', 404);
      return;
    }
    next(err);
  }
}
