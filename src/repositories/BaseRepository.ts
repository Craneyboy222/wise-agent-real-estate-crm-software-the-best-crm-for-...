import { Pool } from 'pg';

export abstract class BaseRepository {
  protected pool: Pool;

  constructor(pool: Pool) {
    this.pool = pool;
  }

  protected async query<T>(text: string, params?: any[]): Promise<T[]> {
    try {
      const res = await this.pool.query(text, params);
      return res.rows;
    } catch (error) {
      console.error('Database query error:', error);
      throw error;
    }
  }
}
