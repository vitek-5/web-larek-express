import {
  ErrorRequestHandler, NextFunction, Request, Response,
} from 'express';
import { CelebrateError } from 'celebrate';

interface AppError extends Error {
  statusCode?: number;
}

const errorHandler: ErrorRequestHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof CelebrateError) {
    const message = Array.from(err.details.values()).map((e) => e.message).join(', ');
    res.status(400).send({ message });
    return;
  }
  if (err.statusCode) {
    res.status(err.statusCode).send({ message: err.message });
    return;
  }
  res.status(500).send({ message: 'Неизвестная ошибка' });
};

export default errorHandler;
