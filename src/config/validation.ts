/* Validation rules */
import { body, param } from 'express-validator';

export const userRegistrationValidation = [
  body('username').isString().isLength({ min: 4 }),
  body('email').isEmail(),
  body('password').isLength({ min: 6 })
];

export const userLoginValidation = [
  body('username').isString(),
  body('password').isString()
];

export const bookingValidation = [
  body('sunbed_id').isInt(),
  body('booking_date').isISO8601()
];

export const reviewValidation = [
  body('beach_id').isInt(),
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').isString()
];