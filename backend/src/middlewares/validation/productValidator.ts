// middlewares/validation/productValidator.ts
import { celebrate, Joi, Segments } from 'celebrate';

const productValidator = celebrate({
  [Segments.BODY]: Joi.object({
    title: Joi.string().required().min(2).max(30)
      .messages({
        'any.required': 'Поле "title" должно быть заполнено!',
        'string.min': 'Минимальная длина поля "title" - 2',
        'string.max': 'Максимальная длина поля "title" - 30',
      }),
    image: Joi.object({
      fileName: Joi.string().required(),
      originalName: Joi.string().required(),
    }).required().messages({
      'any.required': 'Поле "image" должно быть заполнено!',
    }),
    category: Joi.string().required().messages({
      'any.required': 'Поле "category" должно быть заполнено!',
    }),
    description: Joi.string().optional(),
    price: Joi.number().optional(),
  }),
});

export default productValidator;
