import { Review } from '../models/Review';
import { DatabaseError } from '../errors';

export class ReviewService {
  async createReview(userId: number, productId: number, content: string, rating: number): Promise<Review> {
    try {
      const newReview = await Review.create({ userId, productId, content, rating });
      return newReview;
    } catch (error) {
      console.error('Error creating review:', error);
      throw new DatabaseError('Failed to create review');
    }
  }

  async getReviewById(reviewId: number): Promise<Review | null> {
    try {
      return await Review.findByPk(reviewId);
    } catch (error) {
      console.error('Error retrieving review:', error);
      throw new DatabaseError('Failed to retrieve review');
    }
  }
}