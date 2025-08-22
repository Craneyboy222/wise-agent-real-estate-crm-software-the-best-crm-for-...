import { Notification } from '../models/Notification';
import { DatabaseError } from '../errors';
import { EventEmitter } from 'events';

const notificationEmitter = new EventEmitter();

export class NotificationService {
  async createNotification(userId: number, message: string): Promise<Notification> {
    try {
      const newNotification = await Notification.create({ userId, message });
      notificationEmitter.emit('newNotification', newNotification);
      return newNotification;
    } catch (error) {
      console.error('Error creating notification:', error);
      throw new DatabaseError('Failed to create notification');
    }
  }

  async getNotificationsForUser(userId: number): Promise<Notification[]> {
    try {
      return await Notification.findAll({ where: { userId } });
    } catch (error) {
      console.error('Error retrieving notifications:', error);
      throw new DatabaseError('Failed to retrieve notifications');
    }
  }
}

notificationEmitter.on('newNotification', (notification) => {
  // Logic to handle real-time notification (e.g., WebSocket)
  console.log('New notification:', notification);
});