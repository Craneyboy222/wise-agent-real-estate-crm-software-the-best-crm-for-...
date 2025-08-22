import { Pool } from 'pg';
import { IReview } from '../models/Review';
import { BaseRepository } from './BaseRepository';

export class ReviewRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async getAllReviews(): Promise<IReview[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Reviews');
      return res.rows;
    } catch (error) {
      console.error('Error fetching reviews:', error);
      throw error;
    }
  }

  async createReview(review: IReview): Promise<void> {
    try {
      const query = 'INSERT INTO Reviews (ProductID, UserID, Rating, Comment) VALUES ($1, $2, $3, $4)';
      const values = [review.productId, review.userId, review.rating, review.comment];
      await this.pool.query(query, values);
    } catch (error) {
      console.error('Error creating review:', error);
      throw error;
    }
  }
}
