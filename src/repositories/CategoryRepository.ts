import { Pool } from 'pg';
import { ICategory } from '../models/Category';
import { BaseRepository } from './BaseRepository';

export class CategoryRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async getAllCategories(): Promise<ICategory[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Categories');
      return res.rows;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }

  async createCategory(category: ICategory): Promise<void> {
    try {
      const query = 'INSERT INTO Categories (Name) VALUES ($1)';
      const values = [category.name];
      await this.pool.query(query, values);
    } catch (error) {
      console.error('Error creating category:', error);
      throw error;
    }
  }
}
