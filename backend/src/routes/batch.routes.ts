import { Router } from 'express';
import { create, getByFarm, getOne, updateStage, remove } from '../controllers/batch.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createBatchValidator, updateStageValidator } from '../validators/batch.validators';

const router = Router();

router.use(authenticate);

router.post('/', authorize('FARMER', 'ADMIN'), createBatchValidator, validate, create);
router.get('/farm/:farmId', getByFarm);
router.get('/:id', getOne);
router.patch('/:id/stage', authorize('FARMER', 'ADMIN'), updateStageValidator, validate, updateStage);
router.delete('/:id', authorize('FARMER', 'ADMIN'), remove);

export default router;
