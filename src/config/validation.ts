/* Validation rules */
import { body } from 'express-validator';

export const userValidationRules = [
  body('email').isEmail().withMessage('Must be a valid email'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
];

export const contactValidationRules = [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Must be a valid email'),
];

export const leadValidationRules = [
  body('status').isIn(['new', 'in progress', 'closed']).withMessage('Invalid status'),
];