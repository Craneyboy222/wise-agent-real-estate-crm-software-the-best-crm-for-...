import { Pool } from 'pg';
import { IAuditLog } from '../models/AuditLog';
import { BaseRepository } from './BaseRepository';

export class AuditLogRepository extends BaseRepository {
  constructor(pool: Pool) {
    super(pool);
  }

  async getAllAuditLogs(): Promise<IAuditLog[]> {
    try {
      const res = await this.pool.query('SELECT * FROM AuditLogs');
      return res.rows;
    } catch (error) {
      console.error('Error fetching audit logs:', error);
      throw error;
    }
  }

  async createAuditLog(auditLog: IAuditLog): Promise<void> {
    try {
      const query = 'INSERT INTO AuditLogs (UserID, Action, Timestamp) VALUES ($1, $2, $3)';
      const values = [auditLog.userId, auditLog.action, auditLog.timestamp];
      await this.pool.query(query, values);
    } catch (error) {
      console.error('Error creating audit log:', error);
      throw error;
    }
  }
}
