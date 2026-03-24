import request from 'supertest';
import app from '../../src/app';
const db = require('../../src/config/database');

describe('GET /health', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should return 200 with health status when DB is connected', async () => {
    // On laisse le comportement réel (DB connectée)
    const res = await request(app).get('/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('success');
    expect(res.body.data).toMatchObject({
      status: 'ok',
      database: 'connected',
    });
    expect(res.body.data.uptime).toBeGreaterThanOrEqual(0);
    expect(res.body.data.timestamp).toBeDefined();
  });

  it('should return 503 when DB is disconnected', async () => {
    jest.spyOn(db, 'checkDatabaseConnection').mockResolvedValueOnce(false);

    const res = await request(app).get('/health');

    expect(res.status).toBe(503);
    expect(res.body.status).toBe('error');
    expect(res.body.data).toMatchObject({
      status: 'degraded',
      database: 'disconnected',
    });
    // On peut ajouter d'autres assertions si besoin
  });
}); // Closing the describe block for 'GET /health'

describe('404 handler', () => {
  it('should return 404 JSON for unknown routes', async () => {
    const res = await request(app).get('/nonexistent');

    expect(res.status).toBe(404);
    expect(res.body).toEqual({
      status: 'error',
      message: 'Route not found',
    });
  });
});
