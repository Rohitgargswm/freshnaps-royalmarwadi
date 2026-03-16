import { Router } from 'express';
import * as orderCtrl from '../controllers/order.controller.js';
import { protect, adminOnly } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validate.middleware.js';
import { createOrderSchema } from '../validators/schemas.js';

const router = Router();

router.post('/', protect, validate(createOrderSchema), orderCtrl.createOrder);
router.get('/my-orders', protect, orderCtrl.getMyOrders);
router.get('/all', protect, adminOnly, orderCtrl.getAllOrders);
router.get('/:id', protect, orderCtrl.getOrder);
router.put('/:id/status', protect, adminOnly, orderCtrl.updateOrderStatus);

export default router;
