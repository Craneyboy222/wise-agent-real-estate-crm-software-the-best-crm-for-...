import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Notification {
  @PrimaryGeneratedColumn()
  notificationId: number;

  @Column({ length: 255 })
  message: string;

  @Column('timestamp')
  createdAt: Date;

  @ManyToOne(() => User, user => user.notifications)
  user: User;
}