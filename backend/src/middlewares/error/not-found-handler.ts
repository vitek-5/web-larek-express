// middlewares/error/not-found.ts
import { Request, Response, NextFunction } from 'express';
import NotFoundError from '../../errors/404-not-found';

const notFoundHandler = (_req: Request, _res: Response, next: NextFunction) => {
  next(new NotFoundError('Маршрут не найден'));
};

export default notFoundHandler;
