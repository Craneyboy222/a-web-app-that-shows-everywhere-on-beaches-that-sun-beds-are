import { Request, Response } from 'express';
import { Beach } from '../models/Beach';
import { handleError } from '../utils/errorHandler';

export const searchBeaches = async (req: Request, res: Response) => {
  try {
    const { location, price, amenities } = req.query;
    const filters: any = {};
    if (location) filters.location = location;
    if (price) filters.price = price;
    if (amenities) filters.amenities = amenities;

    const beaches = await Beach.find(filters);
    res.status(200).json({ beaches });
  } catch (error) {
    handleError(res, error);
  }
};