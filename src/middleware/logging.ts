import { Request, Response, NextFunction } from 'express';
import morgan from 'morgan';

morgan.token('body', (req: Request) => JSON.stringify(req.body));

const loggingMiddleware = morgan(':method :url :status :res[content-length] - :response-time ms :body', {
  skip: (req: Request) => req.method === 'OPTIONS', // Skip logging for CORS preflight requests
  stream: { write: (message) => console.log(message.trim()) }
});

export { loggingMiddleware };