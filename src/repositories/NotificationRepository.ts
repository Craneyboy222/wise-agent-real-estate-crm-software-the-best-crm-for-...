import { Pool } from 'pg';
import { INotification } from '../models/Notification';
import { BaseRepository } from './BaseRepository';

export class NotificationRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async getAllNotifications(): Promise<INotification[]> {
    try {
      const res = await this.pool.query('SELECT * FROM Notifications');
      return res.rows;
    } catch (error) {
      console.error('Error fetching notifications:', error);
      throw error;
    }
  }

  async createNotification(notification: INotification): Promise<void> {
    try {
      const query = 'INSERT INTO Notifications (UserID, Message, Read) VALUES ($1, $2, $3)';
      const values = [notification.userId, notification.message, notification.read];
      await this.pool.query(query, values);
    } catch (error) {
      console.error('Error creating notification:', error);
      throw error;
    }
  }
}
