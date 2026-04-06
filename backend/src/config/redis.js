const redis = require('redis');
const logger = require('./logger');

const redisClient = redis.createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

redisClient.on('error', (err) => {
    logger.error('Redis Client Error: ' + err.message);
});

redisClient.on('connect', () => {
    logger.info('Redis connection established');
});

const connectRedis = async () => {
    try {
        await redisClient.connect();
    } catch (err) {
        // Failing silently ensures API continues to function without caching
        logger.warn('Failed to connect to Redis. Caching will be disabled.');
    }
};

connectRedis();

module.exports = redisClient;
