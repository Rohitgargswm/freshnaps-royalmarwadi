import * as reviewService from '../services/review.service.js';

export const createReview = async (req, res, next) => {
  try {
    const review = await reviewService.createReview(req.user._id, req.body);
    res.status(201).json({ success: true, data: review });
  } catch (error) { next(error); }
};

export const getProductReviews = async (req, res, next) => {
  try {
    const result = await reviewService.getProductReviews(req.params.productId, req.query);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const deleteReview = async (req, res, next) => {
  try {
    const isAdmin = ['admin', 'superadmin'].includes(req.user.role);
    await reviewService.deleteReview(req.params.id, req.user._id, isAdmin);
    res.json({ success: true, message: 'Review deleted' });
  } catch (error) { next(error); }
};
