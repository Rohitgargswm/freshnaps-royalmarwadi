import { OrderRepository } from '../repositories/index.js';
import { CartRepository } from '../repositories/index.js';
import Product from '../models/Product.js';
import AppError from '../utils/AppError.js';

const orderRepo = new OrderRepository();
const cartRepo = new CartRepository();

export const createOrder = async (userId, orderData) => {
  const { items, shippingAddress, paymentMethod, promoCode } = orderData;

  // Validate products and calculate totals
  let subtotal = 0;
  const orderItems = [];

  for (const item of items) {
    const product = await Product.findById(item.product).populate('brand');
    if (!product) throw new AppError(`Product not found: ${item.product}`, 404);

    let price = product.price;
    let variantName = '';
    let variantSku = '';

    // If variant specified, use variant price
    if (item.variantSku && product.variants.length > 0) {
      const variant = product.variants.find(v => v.sku === item.variantSku);
      if (variant) {
        price = variant.price;
        variantName = variant.name;
        variantSku = variant.sku;
      }
    }

    subtotal += price * item.quantity;

    orderItems.push({
      product: product._id,
      name: product.name,
      variant: variantName,
      variantSku,
      quantity: item.quantity,
      price,
      image: product.images[0]?.url || '',
      brand: product.brand._id,
    });
  }

  const tax = subtotal * 0.08; // 8% tax
  const shippingCost = subtotal >= 1500 ? 0 : 49.99;
  const total = subtotal + tax + shippingCost;

  const order = await orderRepo.create({
    user: userId,
    items: orderItems,
    shippingAddress,
    paymentMethod,
    promoCode,
    subtotal,
    tax,
    shippingCost,
    total,
  });

  // Clear cart after order
  await cartRepo.model.findOneAndUpdate({ user: userId }, { items: [] });

  return order;
};

export const getMyOrders = async (userId, query = {}) => {
  const { page = 1, limit = 10 } = query;
  const skip = (Number(page) - 1) * Number(limit);

  const [orders, total] = await Promise.all([
    orderRepo.findByUser(userId, { limit: Number(limit), skip }),
    orderRepo.count({ user: userId }),
  ]);

  return {
    orders,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
  };
};

export const getOrderById = async (orderId, userId, isAdmin) => {
  const order = await orderRepo.findById(orderId, 'user items.product items.brand');
  if (!order) throw new AppError('Order not found', 404);

  // Only allow user to see their own orders (unless admin)
  if (!isAdmin && order.user._id.toString() !== userId.toString()) {
    throw new AppError('Not authorized', 403);
  }

  return order;
};

export const updateOrderStatus = async (orderId, status) => {
  const validTransitions = {
    pending: ['confirmed', 'cancelled'],
    confirmed: ['processing', 'cancelled'],
    processing: ['shipped', 'cancelled'],
    shipped: ['delivered'],
    delivered: ['refunded'],
  };

  const order = await orderRepo.findById(orderId);
  if (!order) throw new AppError('Order not found', 404);

  if (!validTransitions[order.status]?.includes(status)) {
    throw new AppError(`Cannot transition from ${order.status} to ${status}`, 400);
  }

  order.status = status;
  if (status === 'delivered') order.deliveredAt = new Date();
  if (status === 'cancelled' || status === 'refunded') {
    // Could add refund logic here
  }

  await order.save();
  return order;
};

export const getAllOrders = async (query = {}) => {
  const { status, page = 1, limit = 20 } = query;
  const filter = {};
  if (status) filter.status = status;

  const skip = (Number(page) - 1) * Number(limit);

  const [orders, total] = await Promise.all([
    orderRepo.findAll(filter, { sort: '-createdAt', limit: Number(limit), skip, populate: 'user items.brand' }),
    orderRepo.count(filter),
  ]);

  return {
    orders,
    pagination: { page: Number(page), limit: Number(limit), total, pages: Math.ceil(total / Number(limit)) },
  };
};
