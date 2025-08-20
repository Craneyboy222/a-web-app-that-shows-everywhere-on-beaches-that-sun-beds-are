import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../db'; // Assuming you have a db.ts that exports a configured pool
import { body, validationResult } from 'express-validator';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await body('username').isString().isLength({ min: 3 }).run(req);
    await body('password').isString().isLength({ min: 6 }).run(req);
    await body('email').isEmail().run(req);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password, email } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const client = await pool.connect();
    try {
      const result = await client.query(
        'INSERT INTO Users (username, password, email) VALUES ($1, $2, $3) RETURNING id',
        [username, hashedPassword, email]
      );

      const userId = result.rows[0].id;
      const token = jwt.sign({ userId }, JWT_SECRET, { expiresIn: '1h' });

      res.status(201).json({ token, userId });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error in registerUser:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await body('username').isString().run(req);
    await body('password').isString().run(req);

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, password } = req.body;

    const client = await pool.connect();
    try {
      const userResult = await client.query('SELECT id, password FROM Users WHERE username = $1', [username]);

      if (userResult.rowCount === 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const user = userResult.rows[0];

      const isPasswordValid = await bcrypt.compare(password, user.password);

      if (!isPasswordValid) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

      res.status(200).json({ token, userId: user.id });
    } finally {
      client.release();
    }
  } catch (error) {
    console.error('Error in loginUser:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    const token = authHeader.split(' ')[1];

    jwt.verify(token, JWT_SECRET, (err, user) => {
      if (err) {
        return res.sendStatus(403);
      }

      req.user = user;
      next();
    });
  } else {
    res.sendStatus(401);
  }
};
