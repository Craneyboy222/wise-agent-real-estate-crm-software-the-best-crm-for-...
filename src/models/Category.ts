import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Product } from './Product';

@Entity()
export class Category {
  @PrimaryGeneratedColumn()
  categoryId: number;

  @Column({ length: 100 })
  name: string;

  @OneToMany(() => Product, product => product.category)
  products: Product[];
}