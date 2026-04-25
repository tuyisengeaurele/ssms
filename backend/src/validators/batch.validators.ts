import { body } from 'express-validator';

export const createBatchValidator = [
  body('farmId').notEmpty().withMessage('Farm ID is required.'),
  body('expectedHarvestDate')
    .isISO8601()
    .withMessage('Expected harvest date must be a valid ISO date.')
    .toDate(),
  body('notes').optional().isString().isLength({ max: 500 }),
];

export const updateStageValidator = [
  body('stage')
    .isIn(['EGG', 'LARVA', 'PUPA', 'COCOON', 'HARVEST'])
    .withMessage('Invalid lifecycle stage.'),
];
