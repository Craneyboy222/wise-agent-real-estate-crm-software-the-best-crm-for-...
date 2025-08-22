import { Pool } from 'pg';

export const clearDatabase = async (pool: Pool) => {
  await pool.query('TRUNCATE TABLE Users, Contacts, Leads, Tasks RESTART IDENTITY CASCADE;');
};

export const insertTestData = async (pool: Pool) => {
  await pool.query("INSERT INTO Users (Name, Email, PasswordHash) VALUES ('John Doe', 'john@example.com', 'hashedpassword');");
};