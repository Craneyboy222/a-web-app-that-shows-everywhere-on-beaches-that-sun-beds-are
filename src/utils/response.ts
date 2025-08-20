import { Response } from 'express';

export const successResponse = (res: Response, data: any, message = 'Success', statusCode = 200) => {
  res.status(statusCode).json({
    status: 'success',
    message,
    data
  });
};

export const errorResponse = (res: Response, error: any, message = 'An error occurred', statusCode = 500) => {
  res.status(statusCode).json({
    status: 'error',
    message,
    error: error.message || error
  });
};