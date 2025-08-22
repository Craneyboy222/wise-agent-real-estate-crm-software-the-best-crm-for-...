import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  orderId: number;

  @ManyToOne(() => User, user => user.orders)
  user: User;

  @Column('decimal')
  totalAmount: number;

  @Column('timestamp')
  orderDate: Date;
}