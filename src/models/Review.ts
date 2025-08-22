import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Product } from './Product';
import { User } from './User';

@Entity()
export class Review {
  @PrimaryGeneratedColumn()
  reviewId: number;

  @Column('text')
  content: string;

  @Column('int')
  rating: number;

  @ManyToOne(() => Product, product => product.reviews)
  product: Product;

  @ManyToOne(() => User, user => user.reviews)
  user: User;
}