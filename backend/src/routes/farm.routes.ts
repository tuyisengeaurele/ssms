import { Router } from 'express';
import { create, getAll, getOne, update, remove } from '../controllers/farm.controller';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createFarmValidator, updateFarmValidator } from '../validators/farm.validators';

const router = Router();

router.use(authenticate);

router.get('/', getAll);
router.post('/', authorize('FARMER', 'ADMIN'), createFarmValidator, validate, create);
router.get('/:id', getOne);
router.patch('/:id', authorize('FARMER', 'ADMIN'), updateFarmValidator, validate, update);
router.delete('/:id', authorize('FARMER', 'ADMIN'), remove);

export default router;
