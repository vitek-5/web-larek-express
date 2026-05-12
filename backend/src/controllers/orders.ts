import { faker } from '@faker-js/faker';
import { NextFunction, Request, Response } from 'express';
import { Error as MongooseError } from 'mongoose';
import Product from '../models/products';
import NotFoundError from '../errors/404-not-found';
import BadRequestError from '../errors/400-bad-request';
import InternalServerError from '../errors/500-internal-server';

const createOrder = (req: Request, res: Response, next: NextFunction) => {
  const { items, total } = req.body;

  Product.find({ _id: { $in: items } })
    .then((products) => {
      const foundIds = new Set(products.map((p) => p._id.toString()));
      const missingId = items.find((id: string) => !foundIds.has(id));

      if (missingId) {
        next(new NotFoundError(`Товар с ID ${missingId} не найден`));
        return;
      }

      const invalidProduct = products.find((p) => p.price === null);
      if (invalidProduct) {
        next(new BadRequestError(`Товар "${invalidProduct.title}" не продаётся`));
        return;
      }

      const sum = products.reduce((acc, p) => acc + (p.price as number), 0);

      if (sum !== total) {
        next(new BadRequestError('Стоимость заказа не совпадает с суммой товаров'));
        return;
      }

      res.status(201).send({
        id: faker.string.uuid(),
        total: sum,
      });
    })
    .catch((err) => {
      if (err instanceof MongooseError.ValidationError) {
        next(new BadRequestError(err.message));
        return;
      }
      next(new InternalServerError('Непредвиденная ошибка при создании заказа'));
    });
};

export default createOrder;
