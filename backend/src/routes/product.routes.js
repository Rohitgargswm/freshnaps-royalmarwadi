import { Router } from 'express';
import * as productCtrl from '../controllers/product.controller.js';
import { protect, adminOnly } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validate.middleware.js';
import { createProductSchema, updateProductSchema } from '../validators/schemas.js';

const router = Router();

// Public routes
router.get('/', productCtrl.getProducts);
router.get('/featured', productCtrl.getFeatured);
router.get('/bestsellers', productCtrl.getBestSellers);
router.get('/categories', productCtrl.getCategories);
router.get('/brands', productCtrl.getBrands);
router.get('/brands/:slug', productCtrl.getBrand);
router.get('/brand/:brandSlug', productCtrl.getProductsByBrand);
router.get('/slug/:slug', productCtrl.getProduct);
router.get('/:id', productCtrl.getProductById);

// Admin routes
router.post('/', protect, adminOnly, validate(createProductSchema), productCtrl.createProduct);
router.put('/:id', protect, adminOnly, validate(updateProductSchema), productCtrl.updateProduct);
router.delete('/:id', protect, adminOnly, productCtrl.deleteProduct);

export default router;
