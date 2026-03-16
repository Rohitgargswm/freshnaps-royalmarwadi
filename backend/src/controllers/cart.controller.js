import * as cartService from '../services/cart.service.js';

export const getCart = async (req, res, next) => {
  try {
    const cart = await cartService.getCart(req.user._id);
    res.json({ success: true, data: cart });
  } catch (error) { next(error); }
};

export const addToCart = async (req, res, next) => {
  try {
    const cart = await cartService.addToCart(req.user._id, req.body);
    res.json({ success: true, data: cart });
  } catch (error) { next(error); }
};

export const updateCartItem = async (req, res, next) => {
  try {
    const cart = await cartService.updateCartItem(req.user._id, req.params.itemId, req.body.quantity);
    res.json({ success: true, data: cart });
  } catch (error) { next(error); }
};

export const removeFromCart = async (req, res, next) => {
  try {
    const cart = await cartService.removeFromCart(req.user._id, req.params.itemId);
    res.json({ success: true, data: cart });
  } catch (error) { next(error); }
};

export const clearCart = async (req, res, next) => {
  try {
    const cart = await cartService.clearCart(req.user._id);
    res.json({ success: true, data: cart });
  } catch (error) { next(error); }
};
