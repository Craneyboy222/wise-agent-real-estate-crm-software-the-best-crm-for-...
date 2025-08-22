import DatabaseService from './DatabaseService';
import { migrations } from '../lib/migrations';

class MigrationService {
  public async runMigrations() {
    for (const migration of migrations) {
      try {
        await DatabaseService.query(migration);
        console.log(`Migration executed: ${migration}`);
      } catch (error) {
        console.error('Migration failed', error);
        throw error;
      }
    }
  }
}

export default new MigrationService();