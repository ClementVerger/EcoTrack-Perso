import { Pool } from 'pg';
import { config } from './index.js';

export const pool = new Pool({
  connectionString: config.DATABASE_URL,
});

export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    const client = await pool.connect();
    await client.query('SELECT 1');
    client.release();
    return true;
  } catch {
    return false;
  }
}
