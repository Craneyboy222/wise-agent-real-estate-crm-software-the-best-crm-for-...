/* Cache service with Redis integration */
import { createClient } from 'redis';

export class CacheService {
  private client;

  constructor() {
    this.client = createClient();
    this.client.connect().catch(console.error);
  }

  public async setCache(key: string, value: string, expireTime: number) {
    try {
      await this.client.set(key, value, { EX: expireTime });
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  }

  public async getCache(key: string): Promise<string | null> {
    try {
      return await this.client.get(key);
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  }
}