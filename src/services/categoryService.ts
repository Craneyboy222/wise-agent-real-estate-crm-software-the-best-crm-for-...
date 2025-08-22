import { Category } from '../models/Category';
import { DatabaseError } from '../errors';

export class CategoryService {
  async createCategory(name: string): Promise<Category> {
    try {
      const newCategory = await Category.create({ name });
      return newCategory;
    } catch (error) {
      console.error('Error creating category:', error);
      throw new DatabaseError('Failed to create category');
    }
  }

  async getCategoryById(categoryId: number): Promise<Category | null> {
    try {
      return await Category.findByPk(categoryId);
    } catch (error) {
      console.error('Error retrieving category:', error);
      throw new DatabaseError('Failed to retrieve category');
    }
  }
}