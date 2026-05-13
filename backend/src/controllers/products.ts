import { NextFunction, Request, Response } from 'express';
import { Error as MongooseError } from 'mongoose';
import Product from '../models/products';
import BadRequestError from '../errors/400-bad-request';
import InternalServerError from '../errors/500-internal-server';
import ConflictError from '../errors/409-conflict';

export const getProducts = (_req: Request, res: Response, next: NextFunction) => Product.find({})
  .then((items) => res.status(200).send({
    total: items.length,
    items,
  }))
  .catch((err) => next(new InternalServerError(err.message)));

export const createProduct = (req: Request, res: Response, next: NextFunction) => {
  Product.create(req.body)
    .then((product) => {
      res.status(201).send({ product });
    })
    .catch((err) => {
      if (err instanceof Error && err.message.includes('E11000')) {
        next(new ConflictError(`Товар с названием '${req.body.title}' уже существует`));
        return;
      }
      if (err instanceof MongooseError.ValidationError) {
        next(new BadRequestError(err.message));
        return;
      }
      next(new InternalServerError(err.message));
    });
};
