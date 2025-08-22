/* Database configuration */
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: DATABASE_URL,
  ssl: ENVIRONMENT === 'production' ? { rejectUnauthorized: false } : false
});

export default pool;