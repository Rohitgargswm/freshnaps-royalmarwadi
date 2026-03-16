import { ReviewRepository } from '../repositories/index.js';
import AppError from '../utils/AppError.js';

const reviewRepo = new ReviewRepository();

export const createReview = async (userId, reviewData) => {
  return reviewRepo.create({ ...reviewData, user: userId });
};

export const getProductReviews = async (productId, query = {}) => {
  const { page = 1, limit = 10 } = query;
  const skip = (Number(page) - 1) * Number(limit);

  const [reviews, total] = await Promise.all([
    reviewRepo.findByProduct(productId, { limit: Number(limit), skip }),
    reviewRepo.count({ product: productId }),
  ]);

  return {
    reviews,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
  };
};

export const deleteReview = async (reviewId, userId, isAdmin) => {
  const review = await reviewRepo.findById(reviewId);
  if (!review) throw new AppError('Review not found', 404);

  if (!isAdmin && review.user.toString() !== userId.toString()) {
    throw new AppError('Not authorized', 403);
  }

  await reviewRepo.deleteById(reviewId);
  return review;
};
