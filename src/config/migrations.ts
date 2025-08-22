/* Migration configuration */
const { migrate } = require('postgres-migrations');
import pool from './database';

export async function runMigrations() {
  try {
    console.log('Running migrations...');
    await migrate({ client: pool }, 'migrations');
    console.log('Migrations completed.');
  } catch (error) {
    console.error('Migration failed:', error);
  }
}