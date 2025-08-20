import { body, param, query } from 'express-validator';

export const userRegistrationValidation = [
  body('username').isString().notEmpty(),
  body('email').isEmail(),
  body('password').isString().isLength({ min: 6 })
];

export const loginValidation = [
  body('email').isEmail(),
  body('password').isString().notEmpty()
];

export const bookingValidation = [
  body('sunbed_id').isInt(),
  body('booking_date').isISO8601()
];

export const reviewValidation = [
  body('beach_id').isInt(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').optional().isString()
];