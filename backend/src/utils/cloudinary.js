import { v2 as cloudinary } from 'cloudinary';
import env from '../config/env.js';
import logger from './logger.js';

export const configureCloudinary = () => {
  if (env.CLOUDINARY_CLOUD_NAME) {
    cloudinary.config({
      cloud_name: env.CLOUDINARY_CLOUD_NAME,
      api_key: env.CLOUDINARY_API_KEY,
      api_secret: env.CLOUDINARY_API_SECRET,
    });
    logger.info('Cloudinary configured');
  } else {
    logger.warn('Cloudinary credentials not provided');
  }
};

export const uploadImage = async (filePath, folder = 'brandbazaar') => {
  const result = await cloudinary.uploader.upload(filePath, {
    folder,
    transformation: [{ width: 800, height: 800, crop: 'limit', quality: 'auto' }],
  });
  return {
    url: result.secure_url,
    publicId: result.public_id,
  };
};

export const deleteImage = async (publicId) => {
  await cloudinary.uploader.destroy(publicId);
};

export default cloudinary;
