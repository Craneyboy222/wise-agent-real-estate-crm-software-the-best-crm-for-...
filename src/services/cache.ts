import Redis from 'ioredis';

const redisClient = new Redis();

export const setCache = async (key: string, value: string, ttl: number) => {
  await redisClient.set(key, value, 'EX', ttl);
};

export const getCache = async (key: string) => {
  return await redisClient.get(key);
};

export default redisClient;