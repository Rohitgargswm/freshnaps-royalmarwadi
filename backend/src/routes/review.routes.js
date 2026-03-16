import { Router } from 'express';
import * as reviewCtrl from '../controllers/review.controller.js';
import { protect } from '../middlewares/auth.middleware.js';
import validate from '../middlewares/validate.middleware.js';
import { createReviewSchema } from '../validators/schemas.js';

const router = Router();

router.post('/', protect, validate(createReviewSchema), reviewCtrl.createReview);
router.get('/product/:productId', reviewCtrl.getProductReviews);
router.delete('/:id', protect, reviewCtrl.deleteReview);

export default router;
