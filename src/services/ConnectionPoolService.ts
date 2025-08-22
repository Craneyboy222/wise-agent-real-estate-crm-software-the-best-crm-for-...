import { Pool } from 'pg';

class ConnectionPoolService {
  private pool: Pool;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
      max: 20, // maximum number of clients in the pool
      idleTimeoutMillis: 30000 // close idle clients after 30 seconds
    });
  }

  public getPool() {
    return this.pool;
  }

  public async closePool() {
    await this.pool.end();
  }
}

export default new ConnectionPoolService();