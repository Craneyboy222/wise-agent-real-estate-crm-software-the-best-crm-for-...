import { Pool } from 'pg';
import { IUser } from '../models/User';
import { BaseRepository } from './BaseRepository';

export class UserRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async getAllUsers(): Promise<IUser[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Users');
      return res.rows;
    } catch (error) {
      console.error('Error fetching users:', error);
      throw error;
    }
  }

  async createUser(user: IUser): Promise<void> {
    try {
      const query = 'INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3)';
      const values = [user.name, user.email, user.passwordHash];
      await this.pool.query(query, values);
    } catch (error) {
      console.error('Error creating user:', error);
      throw error;
    }
  }
}
