import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { body, validationResult, query } from 'express-validator';

// Initialize PostgreSQL pool
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Middleware for authentication
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (!token) return res.status(401).send('Access denied. No token provided.');

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(400).send('Invalid token.');
  }
};

// Get all beaches
export const getBeaches = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM Beaches');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching beaches:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get beach by ID
export const getBeachById = async (req: Request, res: Response) => {
  const { id } = req.params;
  try {
    const result = await pool.query('SELECT * FROM Beaches WHERE id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: 'Beach not found' });
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching beach by ID:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get sun beds with filters
export const getSunBeds = [
  query('location').optional().isString(),
  query('price').optional().isDecimal(),
  query('amenities').optional().isString(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { location, price, amenities } = req.query;
    let query = 'SELECT * FROM SunBeds WHERE availability = TRUE';
    const values: any[] = [];

    if (location) {
      query += ' AND location = $1';
      values.push(location);
    }
    if (price) {
      query += ' AND price <= $2';
      values.push(price);
    }
    if (amenities) {
      query += ' AND amenities @> $3';
      values.push(amenities);
    }

    try {
      const result = await pool.query(query, values);
      res.json(result.rows);
    } catch (error) {
      console.error('Error fetching sun beds:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
];

// Create a new booking
export const createBooking = [
  body('user_id').isInt(),
  body('sunbed_id').isInt(),
  body('booking_date').isDate(),
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { user_id, sunbed_id, booking_date } = req.body;
    try {
      const result = await pool.query(
        'INSERT INTO Bookings (user_id, sunbed_id, booking_date, status) VALUES ($1, $2, $3, $4) RETURNING *',
        [user_id, sunbed_id, booking_date, 'Confirmed']
      );
      res.status(201).json(result.rows[0]);
    } catch (error) {
      console.error('Error creating booking:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
];

// Error handling middleware
export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Internal server error' });
};
