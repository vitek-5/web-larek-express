import {
  ErrorRequestHandler, NextFunction, Request, Response,
} from 'express';

interface AppError extends Error {
  statusCode?: number;
}

const errorHandler: ErrorRequestHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err.statusCode) {
    res.status(err.statusCode).send({ error: err.message });
  }
};

export default errorHandler;
