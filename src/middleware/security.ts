import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import express from 'express';

const app = express();

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

// Input validation and sanitization
export const validateUser = [
  body('username').isString().isLength({ min: 3 }).trim().escape(),
  body('password').isString().isLength({ min: 5 }).trim(),
  body('email').isEmail().normalizeEmail()
];

// Password hashing
export const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

// CORS configuration
app.use(cors({
  origin: '*',
  methods: 'GET,POST,PUT,DELETE',
  allowedHeaders: 'Content-Type,Authorization'
}));

// Security headers
app.use(helmet());

// Audit logging
export const auditLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`Audit Log: ${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
};

// Session management
app.use((req: Request, res: Response, next: NextFunction) => {
  req.session = req.session || {};
  next();
});

// Validate request input
export const validateInput = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Use the rate limiter
app.use(limiter);

// Example JWT authentication middleware
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if (token) {
    jwt.verify(token, process.env.JWT_SECRET || 'secret', (err, user) => {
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