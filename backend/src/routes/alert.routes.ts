import { Router } from 'express';
import { Response, NextFunction } from 'express';
import { authenticate, AuthRequest } from '../middleware/auth.middleware';
import { prisma } from '../utils/prisma';
import { successResponse } from '../utils/apiResponse';

const router = Router();

router.use(authenticate);

router.get('/batch/:batchId', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const alerts = await prisma.alertLog.findMany({
      where: { batchId: req.params.batchId },
      orderBy: { createdAt: 'desc' },
    });
    successResponse(res, alerts);
  } catch (err) { next(err); }
});

router.patch('/:id/read', async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const alert = await prisma.alertLog.update({
      where: { id: req.params.id },
      data: { isRead: true },
    });
    successResponse(res, alert, 'Alert marked as read.');
  } catch (err) { next(err); }
});

export default router;
