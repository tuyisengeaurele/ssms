import { body } from 'express-validator';

export const createFarmValidator = [
  body('name').trim().notEmpty().withMessage('Farm name is required.').isLength({ max: 150 }),
  body('location').trim().notEmpty().withMessage('Location is required.').isLength({ max: 250 }),
];

export const updateFarmValidator = [
  body('name').optional().trim().notEmpty().isLength({ max: 150 }),
  body('location').optional().trim().notEmpty().isLength({ max: 250 }),
];
