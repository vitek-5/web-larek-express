import { celebrate, Joi, Segments } from 'celebrate';
import mongoose from 'mongoose';

const orderSchema = Joi.object({
  payment: Joi.string()
    .valid('card', 'online')
    .required()
    .messages({
      'any.only': 'Поле payment должно быть "card" или "online"',
      'any.required': 'Поле payment обязательно',
    }),
  email: Joi.string()
    .email()
    .required()
    .messages({
      'string.email': 'Некорректный формат email',
      'any.required': 'Поле email обязательно',
    }),

  phone: Joi.string()
    .required()
    .messages({
      'string.base': 'Поле phone должно быть строкой',
      'any.required': 'Поле phone обязательно',
    }),

  address: Joi.string()
    .required()
    .messages({
      'string.base': 'Поле address должно быть строкой',
      'any.required': 'Поле address обязательно',
    }),

  total: Joi.number()
    .required()
    .messages({
      'number.base': 'Поле total должно быть числом',
      'any.required': 'Поле total обязательно',
    }),

  items: Joi.array()
    .items(Joi.string().custom((value, helpers) => {
      if (!mongoose.Types.ObjectId.isValid(value)) {
        return helpers.error('any.invalid');
      }
      return value;
    }))
    .min(1)
    .required()
    .messages({
      'array.base': 'Поле items должно быть массивом',
      'array.min': 'Массив items не может быть пустым',
      'array.includes': 'Каждый элемент items должен быть строкой (ID товара)',
      'any.required': 'Поле items обязательно',
      'any.invalid': 'Некорректный формат ID товара',
    }),
});

export default celebrate({
  [Segments.BODY]: orderSchema,
});
