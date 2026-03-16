import { Router } from 'express';
import * as authCtrl from '../controllers/auth.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validate.middleware.js';
import { registerSchema, loginSchema } from '../validators/schemas.js';

const router = Router();

router.post('/register', validate(registerSchema), authCtrl.register);
router.post('/login', validate(loginSchema), authCtrl.login);
router.post('/refresh-token', authCtrl.refreshToken);
router.post('/logout', protect, authCtrl.logout);
router.get('/profile', protect, authCtrl.getProfile);
router.put('/profile', protect, authCtrl.updateProfile);
router.post('/wishlist/:productId', protect, authCtrl.toggleWishlist);

export default router;
