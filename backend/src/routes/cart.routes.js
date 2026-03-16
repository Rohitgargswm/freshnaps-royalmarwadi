import { Router } from 'express';
import * as cartCtrl from '../controllers/cart.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validate.middleware.js';
import { addToCartSchema } from '../validators/schemas.js';

const router = Router();

router.get('/', protect, cartCtrl.getCart);
router.post('/add', protect, validate(addToCartSchema), cartCtrl.addToCart);
router.put('/item/:itemId', protect, cartCtrl.updateCartItem);
router.delete('/item/:itemId', protect, cartCtrl.removeFromCart);
router.delete('/clear', protect, cartCtrl.clearCart);

export default router;
