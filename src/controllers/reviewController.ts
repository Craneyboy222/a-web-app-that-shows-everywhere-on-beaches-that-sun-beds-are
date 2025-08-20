import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { Review } from '../models/Review';
import { handleError } from '../utils/errorHandler';

export const getReviews = async (req: Request, res: Response) => {
  try {
    const beachId = req.query.beachId;
    const reviews = await Review.find({ beach_id: beachId });
    res.status(200).json({ reviews });
  } catch (error) {
    handleError(res, error);
  }
};

export const submitReview = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { userId, beachId, rating, comment } = req.body;
    const review = new Review({ user_id: userId, beach_id: beachId, rating, comment });
    await review.save();

    res.status(201).json({ message: 'Review submitted successfully', review });
  } catch (error) {
    handleError(res, error);
  }
};