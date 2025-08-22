import { Pool } from 'pg';

let pool: Pool;
beforeAll(() => {
  pool = new Pool({
    user: 'test',
    host: 'localhost',
    database: 'testdb',
    password: 'test',
    port: 5432,
  });
});

afterAll(async () => {
  await pool.end();
});

export default pool;