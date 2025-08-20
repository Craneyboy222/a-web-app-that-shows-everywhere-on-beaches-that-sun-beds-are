import express, { Request, Response, NextFunction } from 'express';
import { body, param, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { Pool } from 'pg';
import { verifyToken } from '../middleware/auth';
import { logger } from '../middleware/logger';

const router = express.Router();
const pool = new Pool();

// Middleware for validating request
const validateRequest = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Create a new booking
router.post(
  '/',
  [verifyToken, body('sunbed_id').isInt(), body('booking_date').isISO8601(), body('status').isString()],
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const { user_id } = (req as any).user;
      const { sunbed_id, booking_date, status } = req.body;

      const client = await pool.connect();
      try {
        const result = await client.query(
          'INSERT INTO Bookings (user_id, sunbed_id, booking_date, status) VALUES ($1, $2, $3, $4) RETURNING *',
          [user_id, sunbed_id, booking_date, status]
        );
        res.status(201).json(result.rows[0]);
      } finally {
        client.release();
      }
    } catch (error) {
      logger.error('Error creating booking', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

// Retrieve details of a specific booking
router.get(
  '/:id',
  [verifyToken, param('id').isInt()],
  validateRequest,
  async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const client = await pool.connect();
      try {
        const result = await client.query('SELECT * FROM Bookings WHERE id = $1 AND user_id = $2', [
          id,
          (req as any).user.user_id
        ]);

        if (result.rows.length === 0) {
          return res.status(404).json({ message: 'Booking not found' });
        }

        res.json(result.rows[0]);
      } finally {
        client.release();
      }
    } catch (error) {
      logger.error('Error retrieving booking', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  }
);

export default router;
