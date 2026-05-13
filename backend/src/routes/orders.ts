import { Router } from 'express';
import createOrder from '../controllers/orders';
import orderValidator from '../middlewares/validation/orderValidator';

const router = Router();

router.post('/', orderValidator, createOrder);

export default router;
