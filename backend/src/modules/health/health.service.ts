import { checkDatabaseConnection } from '../../config/database.js';

export interface HealthStatus {
  status: 'ok' | 'degraded';
  uptime: number;
  database: 'connected' | 'disconnected';
  timestamp: string;
}

export async function getHealthStatus(): Promise<HealthStatus> {
  const dbConnected = await checkDatabaseConnection();

  return {
    status: dbConnected ? 'ok' : 'degraded',
    uptime: process.uptime(),
    database: dbConnected ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  };
}
