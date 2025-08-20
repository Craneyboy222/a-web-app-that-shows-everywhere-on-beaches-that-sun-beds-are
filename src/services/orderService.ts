import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { Booking, User } from '../types';

// Initialize PostgreSQL client
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: Number(process.env.DB_PORT),
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Order Management Service
class OrderService {
  // Create a new booking
  async createBooking(req: Request, res: Response, next: NextFunction) {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { sunbedId, bookingDate } = req.body;
      const token = req.headers.authorization?.split(' ')[1];

      if (!token) {
        return res.status(401).json({ message: 'Authentication token is missing' });
      }

      const decoded = jwt.verify(token, JWT_SECRET) as User;

      // Check sunbed availability
      const { rows: sunbeds } = await pool.query('SELECT availability FROM SunBeds WHERE id = $1', [sunbedId]);
      if (sunbeds.length === 0 || !sunbeds[0].availability) {
        return res.status(400).json({ message: 'Sunbed is not available' });
      }

      // Create booking
      const { rows: bookings } = await pool.query(
        'INSERT INTO Bookings (user_id, sunbed_id, booking_date, status) VALUES ($1, $2, $3, $4) RETURNING *',
        [decoded.id, sunbedId, bookingDate, 'CONFIRMED']
      );

      // Update sunbed availability
      await pool.query('UPDATE SunBeds SET availability = FALSE WHERE id = $1', [sunbedId]);

      res.status(201).json({ booking: bookings[0] });
    } catch (error) {
      console.error('Error creating booking:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }

  // Retrieve booking details
  async getBooking(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const token = req.headers.authorization?.split(' ')[1];

      if (!token) {
        return res.status(401).json({ message: 'Authentication token is missing' });
      }

      const decoded = jwt.verify(token, JWT_SECRET) as User;

      const { rows } = await pool.query('SELECT * FROM Bookings WHERE id = $1 AND user_id = $2', [id, decoded.id]);

      if (rows.length === 0) {
        return res.status(404).json({ message: 'Booking not found' });
      }

      res.status(200).json({ booking: rows[0] });
    } catch (error) {
      console.error('Error retrieving booking:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
}

export default new OrderService();
