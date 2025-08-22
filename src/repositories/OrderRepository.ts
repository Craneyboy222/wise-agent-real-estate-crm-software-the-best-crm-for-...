import { Pool } from 'pg';
import { IOrder } from '../models/Order';
import { BaseRepository } from './BaseRepository';

export class OrderRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async getAllOrders(): Promise<IOrder[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Orders');
      return res.rows;
    } catch (error) {
      console.error('Error fetching orders:', error);
      throw error;
    }
  }

  async createOrder(order: IOrder): Promise<void> {
    try {
      const query = 'INSERT INTO Orders (UserID, TotalAmount) VALUES ($1, $2)';
      const values = [order.userId, order.totalAmount];
      await this.pool.query(query, values);
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    }
  }
}
