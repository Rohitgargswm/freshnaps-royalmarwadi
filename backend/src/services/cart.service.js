import { CartRepository } from '../repositories/index.js';
import Product from '../models/Product.js';
import AppError from '../utils/AppError.js';

const cartRepo = new CartRepository();

export const getCart = async (userId) => {
  let cart = await cartRepo.findByUser(userId);
  if (!cart) {
    cart = await cartRepo.create({ user: userId, items: [] });
  }
  return cart;
};

export const addToCart = async (userId, { product: productId, variant, variantSku, quantity }) => {
  const product = await Product.findById(productId);
  if (!product) throw new AppError('Product not found', 404);

  let price = product.price;
  if (variantSku && product.variants.length > 0) {
    const v = product.variants.find(v => v.sku === variantSku);
    if (v) price = v.price;
  }

  let cart = await cartRepo.findByUser(userId);
  if (!cart) {
    cart = await cartRepo.create({ user: userId, items: [] });
  }

  // Check if item already in cart
  const existingIdx = cart.items.findIndex(
    item => item.product._id.toString() === productId && item.variantSku === (variantSku || '')
  );

  if (existingIdx > -1) {
    cart.items[existingIdx].quantity += quantity || 1;
    cart.items[existingIdx].price = price;
  } else {
    cart.items.push({
      product: productId,
      variant: variant || '',
      variantSku: variantSku || '',
      quantity: quantity || 1,
      price,
    });
  }

  await cart.save();
  return cartRepo.findByUser(userId); // Return populated
};

export const updateCartItem = async (userId, itemId, quantity) => {
  const cart = await cartRepo.findByUser(userId);
  if (!cart) throw new AppError('Cart not found', 404);

  const item = cart.items.id(itemId);
  if (!item) throw new AppError('Item not found in cart', 404);

  if (quantity <= 0) {
    cart.items.pull(itemId);
  } else {
    item.quantity = quantity;
  }

  await cart.save();
  return cartRepo.findByUser(userId);
};

export const removeFromCart = async (userId, itemId) => {
  const cart = await cartRepo.findByUser(userId);
  if (!cart) throw new AppError('Cart not found', 404);

  cart.items.pull(itemId);
  await cart.save();
  return cartRepo.findByUser(userId);
};

export const clearCart = async (userId) => {
  const cart = await cartRepo.findByUser(userId);
  if (!cart) return;
  cart.items = [];
  await cart.save();
  return cart;
};
