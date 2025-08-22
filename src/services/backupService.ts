/* Backup service with automated scheduling */
import { scheduleJob } from 'node-schedule';
import { BackupDatabase } from '../database/backupDatabase';

export class BackupService {
  private db: BackupDatabase;

  constructor() {
    this.db = new BackupDatabase();
    this.scheduleBackups();
  }

  private scheduleBackups() {
    scheduleJob('0 2 * * *', async () => {
      try {
        await this.createBackup();
      } catch (error) {
        console.error('Error during scheduled backup:', error);
      }
    });
  }

  public async createBackup() {
    try {
      // Logic to create a database backup
      await this.db.createBackup();
      console.log('Backup created successfully');
    } catch (error) {
      console.error('Error creating backup:', error);
    }
  }
}