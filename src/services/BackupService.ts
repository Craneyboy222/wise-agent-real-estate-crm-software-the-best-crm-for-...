import { exec } from 'child_process';

class BackupService {
  public backupDatabase() {
    const command = `pg_dump ${process.env.DATABASE_URL} -F c -b -v -f backup.dump`;
    exec(command, (error, stdout, stderr) => {
      if (error) {
        console.error('Backup failed', error);
        return;
      }
      console.log('Backup completed:', stdout);
    });
  }
}

export default new BackupService();