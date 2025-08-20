import { Request, Response } from 'express';
import { Beach } from '../models/Beach';
import { SunBed } from '../models/SunBed';
import { handleError } from '../utils/errorHandler';

export const getBeaches = async (_req: Request, res: Response) => {
  try {
    const beaches = await Beach.find();
    res.status(200).json({ beaches });
  } catch (error) {
    handleError(res, error);
  }
};

export const getBeachDetails = async (req: Request, res: Response) => {
  try {
    const beachId = req.params.id;
    const beach = await Beach.findById(beachId);
    if (!beach) {
      return res.status(404).json({ message: 'Beach not found' });
    }
    res.status(200).json({ beach });
  } catch (error) {
    handleError(res, error);
  }
};

export const getAvailableSunBeds = async (req: Request, res: Response) => {
  try {
    const filters = req.query;
    const sunBeds = await SunBed.find({ availability: true, ...filters });
    res.status(200).json({ sunBeds });
  } catch (error) {
    handleError(res, error);
  }
};