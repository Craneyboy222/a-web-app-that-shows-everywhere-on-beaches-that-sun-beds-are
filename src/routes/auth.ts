import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { check, validationResult } from 'express-validator';
import { Pool } from 'pg';

// Initialize express router
const router = express.Router();

// Database pool setup
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false
  }
});

// JWT secret key
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Middleware to validate request
const validate = (checks) => async (req, res, next) => {
  await Promise.all(checks.map(check => check.run(req)));
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Register a new user
router.post('/register',
  validate([
    check('username').isString().notEmpty(),
    check('password').isLength({ min: 6 }),
    check('email').isEmail()
  ]),
  async (req, res) => {
    const { username, password, email } = req.body;
    try {
      const client = await pool.connect();
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await client.query(
        'INSERT INTO Users (username, password, email) VALUES ($1, $2, $3) RETURNING id',
        [username, hashedPassword, email]
      );
      client.release();
      res.status(201).json({ userId: result.rows[0].id });
    } catch (err) {
      console.error('Error registering user:', err);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

// Authenticate a user
router.post('/login',
  validate([
    check('username').isString().notEmpty(),
    check('password').isString().notEmpty()
  ]),
  async (req, res) => {
    const { username, password } = req.body;
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT * FROM Users WHERE username = $1', [username]);
      client.release();
      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const user = result.rows[0];
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }
      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });
      res.json({ token });
    } catch (err) {
      console.error('Error logging in user:', err);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

export default router;
