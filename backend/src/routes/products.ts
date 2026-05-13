import { Router } from 'express';
import { createProduct, getProducts } from '../controllers/products';
import productValidator from '../middlewares/validation/productValidator';

const router = Router();

router.get('/', getProducts);
router.post('/', productValidator, createProduct);

export default router;
