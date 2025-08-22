/* Seeding configuration */
import pool from './database';

export async function seedDatabase() {
  try {
    console.log('Seeding database...');
    await pool.query('INSERT INTO Users (Name, Email, PasswordHash) VALUES ($1, $2, $3)', ['Admin', 'admin@example.com', 'hashedpassword']);
    console.log('Database seeded.');
  } catch (error) {
    console.error('Seeding failed:', error);
  }
}