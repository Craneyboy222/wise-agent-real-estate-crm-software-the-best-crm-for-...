import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn()
  auditLogId: number;

  @Column('text')
  action: string;

  @Column('timestamp')
  timestamp: Date;

  @ManyToOne(() => User, user => user.auditLogs)
  user: User;
}