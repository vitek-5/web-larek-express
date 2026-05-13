// routes/index.ts
import { Router } from 'express';
import productsRouter from './products';
import ordersRouter from './orders';

const router = Router();

router.use('/product', productsRouter);
router.use('/order', ordersRouter);

export default router;
