import { Request, Response, NextFunction } from 'express';
import { setCache, getCache } from '../services/cache';

export const cacheMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const key = req.originalUrl;
  const cachedResponse = await getCache(key);
  if (cachedResponse) {
    res.send(JSON.parse(cachedResponse));
  } else {
    res.sendResponse = res.send;
    res.send = (body) => {
      setCache(key, JSON.stringify(body), 60); // Cache for 60 seconds
      res.sendResponse(body);
    };
    next();
  }
};

export const performanceLogger = (req: Request, res: Response, next: NextFunction) => {
  const startHrTime = process.hrtime();
  res.on('finish', () => {
    const elapsedHrTime = process.hrtime(startHrTime);
    const elapsedTimeInMs = elapsedHrTime[0] * 1000 + elapsedHrTime[1] / 1e6;
    console.log(`${req.method} ${req.url} took ${elapsedTimeInMs} ms`);
  });
  next();
};