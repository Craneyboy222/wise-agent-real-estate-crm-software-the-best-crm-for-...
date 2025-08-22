import { Pool } from 'pg';
import { IProduct } from '../models/Product';
import { BaseRepository } from './BaseRepository';

export class ProductRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async getAllProducts(): Promise<IProduct[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Products');
      return res.rows;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  async createProduct(product: IProduct): Promise<void> {
    try {
      const query = 'INSERT INTO Products (Name, Description, Price) VALUES ($1, $2, $3)';
      const values = [product.name, product.description, product.price];
      await this.pool.query(query, values);
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }
}
