import { Request, Response, NextFunction } from 'express';
import { getCache, setCache } from '../services/cache';

export const cacheMiddleware = (duration: number) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const key = `__express__${req.originalUrl}` || req.url;
    const cachedResponse = await getCache(key);
    if (cachedResponse) {
      res.send(cachedResponse);
    } else {
      res.sendResponse = res.send;
      res.send = (body: any) => {
        setCache(key, body, duration);
        res.sendResponse(body);
      };
      next();
    }
  };
};

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
  console.log(`${req.method} ${req.url}`);
  next();
};