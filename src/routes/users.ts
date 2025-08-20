import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { authenticateJWT } from '../middleware/auth';
import { logger } from '../middleware/logger';

const router = express.Router();
const pool = new Pool();

// JWT Secret Key
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

// Register a new user
router.post('/register',
  body('username').isLength({ min: 3 }),
  body('password').isLength({ min: 6 }),
  body('email').isEmail(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { username, password, email } = req.body;

      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await pool.query(
        'INSERT INTO Users (username, password, email) VALUES ($1, $2, $3) RETURNING id',
        [username, hashedPassword, email]
      );

      res.status(201).json({ userId: result.rows[0].id });
    } catch (error) {
      logger.error(error);
      next(error);
    }
  }
);

// Authenticate a user and return a token
router.post('/login',
  body('username').isString(),
  body('password').isString(),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { username, password } = req.body;

      const result = await pool.query('SELECT * FROM Users WHERE username = $1', [username]);

      if (result.rows.length === 0) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      const user = result.rows[0];

      const isPasswordMatch = await bcrypt.compare(password, user.password);
      if (!isPasswordMatch) {
        return res.status(401).json({ message: 'Invalid username or password' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

      res.json({ token });
    } catch (error) {
      logger.error(error);
      next(error);
    }
  }
);

// Get user profile
router.get('/profile', authenticateJWT, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user?.userId;

    const result = await pool.query('SELECT id, username, email, created_at FROM Users WHERE id = $1', [userId]);

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    logger.error(error);
    next(error);
  }
});

export default router;
