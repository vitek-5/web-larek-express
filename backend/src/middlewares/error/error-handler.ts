import {
  ErrorRequestHandler, NextFunction, Request, Response,
} from 'express';
import { CelebrateError } from 'celebrate';

const errorHandler: ErrorRequestHandler = (
  err,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  const resError = (code: number, message: string) => {
    res.status(code).send({ message });
  };
  if (err instanceof CelebrateError) {
    const message = Array.from(err.details.values()).map((e) => e.message).join(', ');
    resError(400, message);
    return;
  }
  if (err.statusCode) {
    resError(err.statusCode, err.message);
    return;
  }
  resError(500, 'Неизвестная ошибка');
};

export default errorHandler;
