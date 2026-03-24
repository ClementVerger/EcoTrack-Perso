import request from 'supertest';
import app from '../../src/app';

describe('GET /api-docs', () => {
  it('doit retourner la page Swagger UI', async () => {
    const res = await request(app).get('/api-docs');
    expect(res.status).toBe(200);
    expect(res.text).toContain('Swagger UI');
  });
});
