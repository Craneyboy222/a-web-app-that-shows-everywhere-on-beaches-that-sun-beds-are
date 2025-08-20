import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Booking } from '../models/Booking';
import { handleError } from '../utils/errorHandler';

export const createBooking = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { userId, sunbedId, bookingDate, status } = req.body;
    const booking = new Booking({ userId, sunbedId, bookingDate, status });
    await booking.save();

    res.status(201).json({ message: 'Booking created successfully', booking });
  } catch (error) {
    handleError(res, error);
  }
};

export const getBookingDetails = async (req: Request, res: Response) => {
  try {
    const bookingId = req.params.id;
    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.status(200).json({ booking });
  } catch (error) {
    handleError(res, error);
  }
};