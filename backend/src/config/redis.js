// Redis client stub — optional dependency
// If Redis is not available, the app will work without caching.

import logger from '../utils/logger.js';

let redisClient = null;

export const connectRedis = async () => {
  try {
    // Only attempt Redis connection if URL is provided
    const redisUrl = process.env.REDIS_URL;
    if (!redisUrl) {
      logger.info('Redis URL not provided, skipping Redis connection');
      return null;
    }

    // Dynamic import to avoid errors if redis is not installed
    const { createClient } = await import('redis');
    redisClient = createClient({ url: redisUrl });

    redisClient.on('error', (err) => {
      logger.warn(`Redis Client Error: ${err.message}`);
    });

    await redisClient.connect();
    logger.info('Redis Connected');
    return redisClient;
  } catch (error) {
    logger.warn(`Redis not available: ${error.message}. App will run without caching.`);
    return null;
  }
};

export const getRedisClient = () => redisClient;

export default { connectRedis, getRedisClient };
