import { UserRepository } from '../repositories/index.js';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../utils/generateToken.js';
import AppError from '../utils/AppError.js';

const userRepo = new UserRepository();

export const registerUser = async (userData) => {
  const existing = await userRepo.findByEmail(userData.email);
  if (existing) throw new AppError('Email already registered', 400);

  const user = await userRepo.create(userData);
  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  user.refreshToken = refreshToken;
  await user.save();

  return {
    user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role },
    accessToken,
    refreshToken,
  };
};

export const loginUser = async (email, password) => {
  const user = await userRepo.findByEmail(email);
  if (!user) throw new AppError('Invalid email or password', 401);

  const isMatch = await user.comparePassword(password);
  if (!isMatch) throw new AppError('Invalid email or password', 401);

  const accessToken = generateAccessToken(user._id);
  const refreshToken = generateRefreshToken(user._id);

  user.refreshToken = refreshToken;
  await user.save();

  return {
    user: { id: user._id, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role, avatar: user.avatar, loyaltyPoints: user.loyaltyPoints, memberSince: user.memberSince },
    accessToken,
    refreshToken,
  };
};

export const refreshTokens = async (token) => {
  const decoded = verifyRefreshToken(token);
  const user = await userRepo.findByEmail(decoded.id);

  // Verify token matches stored token
  const fullUser = await userRepo.model.findById(decoded.id).select('+refreshToken');
  if (!fullUser || fullUser.refreshToken !== token) {
    throw new AppError('Invalid refresh token', 401);
  }

  const accessToken = generateAccessToken(fullUser._id);
  const newRefreshToken = generateRefreshToken(fullUser._id);

  fullUser.refreshToken = newRefreshToken;
  await fullUser.save();

  return { accessToken, refreshToken: newRefreshToken };
};

export const logoutUser = async (userId) => {
  await userRepo.updateById(userId, { refreshToken: '' });
};

export const getUserProfile = async (userId) => {
  const user = await userRepo.findById(userId);
  if (!user) throw new AppError('User not found', 404);
  return user;
};

export const updateUserProfile = async (userId, updateData) => {
  const user = await userRepo.updateById(userId, updateData);
  if (!user) throw new AppError('User not found', 404);
  return user;
};

export const toggleWishlist = async (userId, productId) => {
  const user = await userRepo.findById(userId);
  if (!user) throw new AppError('User not found', 404);

  const idx = user.wishlist.indexOf(productId);
  if (idx > -1) {
    user.wishlist.splice(idx, 1);
  } else {
    user.wishlist.push(productId);
  }
  await user.save();
  return user.wishlist;
};
