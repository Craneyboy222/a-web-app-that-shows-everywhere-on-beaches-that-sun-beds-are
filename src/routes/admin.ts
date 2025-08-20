import express, { Request, Response, NextFunction } from 'express';
import { check, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { User, SunBed, Booking } from '../models'; // Assuming models are defined
import { isAdmin } from '../middleware/auth';
import { logError } from '../utils/logger';

const router = express.Router();

// Middleware for error handling
const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  logError(err);
  res.status(500).json({ message: 'Internal Server Error' });
};

// Validate JWT and ensure user is admin
const authenticateAdmin = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized' });

  jwt.verify(token, process.env.JWT_SECRET!, (err, decoded) => {
    if (err) return res.status(403).json({ message: 'Forbidden' });
    if (!isAdmin(decoded)) return res.status(403).json({ message: 'Forbidden' });
    req.user = decoded;
    next();
  });
};

// Admin route to manage sun bed availability
router.put('/sunbeds/:id/availability', [
  authenticateAdmin,
  check('availability').isBoolean(),
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params;
    const { availability } = req.body;

    const sunBed = await SunBed.findByPk(id);
    if (!sunBed) return res.status(404).json({ message: 'SunBed not found' });

    sunBed.availability = availability;
    await sunBed.save();

    res.status(200).json(sunBed);
  } catch (err) {
    next(err);
  }
});

// Admin route to update sun bed pricing
router.put('/sunbeds/:id/price', [
  authenticateAdmin,
  check('price').isDecimal(),
], async (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { id } = req.params;
    const { price } = req.body;

    const sunBed = await SunBed.findByPk(id);
    if (!sunBed) return res.status(404).json({ message: 'SunBed not found' });

    sunBed.price = price;
    await sunBed.save();

    res.status(200).json(sunBed);
  } catch (err) {
    next(err);
  }
});

// Admin route to get all bookings
router.get('/bookings', authenticateAdmin, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const bookings = await Booking.findAll();
    res.status(200).json(bookings);
  } catch (err) {
    next(err);
  }
});

// Use the error handler middleware
router.use(errorHandler);

export default router;
