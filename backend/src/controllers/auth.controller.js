import * as authService from '../services/auth.service.js';

export const register = async (req, res, next) => {
  try {
    const result = await authService.registerUser(req.body);
    res.status(201).json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.loginUser(email, password);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const refreshToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    const result = await authService.refreshTokens(refreshToken);
    res.json({ success: true, data: result });
  } catch (error) { next(error); }
};

export const logout = async (req, res, next) => {
  try {
    await authService.logoutUser(req.user._id);
    res.json({ success: true, message: 'Logged out successfully' });
  } catch (error) { next(error); }
};

export const getProfile = async (req, res, next) => {
  try {
    const user = await authService.getUserProfile(req.user._id);
    res.json({ success: true, data: user });
  } catch (error) { next(error); }
};

export const updateProfile = async (req, res, next) => {
  try {
    const user = await authService.updateUserProfile(req.user._id, req.body);
    res.json({ success: true, data: user });
  } catch (error) { next(error); }
};

export const toggleWishlist = async (req, res, next) => {
  try {
    const wishlist = await authService.toggleWishlist(req.user._id, req.params.productId);
    res.json({ success: true, data: wishlist });
  } catch (error) { next(error); }
};
