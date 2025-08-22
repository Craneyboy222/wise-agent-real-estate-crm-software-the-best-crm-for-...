import { exec } from 'child_process';

export const backupDatabase = () => {
  const backupCommand = `pg_dump -U ${process.env.DB_USER} -h ${process.env.DB_HOST} -F c -b -v -f backup.dump ${process.env.DB_NAME}`;
  exec(backupCommand, (error, stdout, stderr) => {
    if (error) {
      console.error('Backup error', error);
      return;
    }
    console.log('Backup completed', stdout);
    if (stderr) {
      console.error('Backup stderr', stderr);
    }
  });
};