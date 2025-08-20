import { Request, Response } from 'express';
import { SunBed } from '../models/SunBed';
import { handleError } from '../utils/errorHandler';

export const manageSunBedAvailability = async (req: Request, res: Response) => {
  try {
    const { sunbedId, availability } = req.body;
    const sunBed = await SunBed.findById(sunbedId);
    if (!sunBed) {
      return res.status(404).json({ message: 'SunBed not found' });
    }
    sunBed.availability = availability;
    await sunBed.save();
    res.status(200).json({ message: 'SunBed availability updated', sunBed });
  } catch (error) {
    handleError(res, error);
  }
};

export const updateSunBedPricing = async (req: Request, res: Response) => {
  try {
    const { sunbedId, price } = req.body;
    const sunBed = await SunBed.findById(sunbedId);
    if (!sunBed) {
      return res.status(404).json({ message: 'SunBed not found' });
    }
    sunBed.price = price;
    await sunBed.save();
    res.status(200).json({ message: 'SunBed pricing updated', sunBed });
  } catch (error) {
    handleError(res, error);
  }
};