import { Router } from 'express';
import { Response, NextFunction } from 'express';
import { authenticate, authorize, AuthRequest } from '../middleware/auth.middleware';
import { prisma } from '../utils/prisma';
import { successResponse } from '../utils/apiResponse';
import { body } from 'express-validator';
import { validate } from '../middleware/validate.middleware';

const router = Router();

router.use(authenticate);

router.post(
  '/',
  authorize('FARMER', 'ADMIN', 'SUPERVISOR'),
  [
    body('batchId').notEmpty(),
    body('temperature').isFloat({ min: -10, max: 60 }).withMessage('Temperature out of range.'),
    body('humidity').isFloat({ min: 0, max: 100 }).withMessage('Humidity out of range.'),
  ],
  validate,
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const reading = await prisma.sensorReading.create({ data: req.body });
      successResponse(res, reading, 'Sensor reading recorded.', 201);
    } catch (err) { next(err); }
  }
);

router.get('/batch/:batchId', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const readings = await prisma.sensorReading.findMany({
      where: { batchId: req.params.batchId },
      orderBy: { timestamp: 'desc' },
      take: 100,
    });
    successResponse(res, readings);
  } catch (err) { next(err); }
});

export default router;
