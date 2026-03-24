import request from 'supertest';
import app from '../../src/app';

describe('GET /api-docs', () => {
  it('doit retourner la page Swagger UI', async () => {
    // Suivre la redirection 301 automatiquement
    const res = await request(app).get('/api-docs').redirects(1);
    expect(res.status).toBe(200);
    expect(res.text).toContain('Swagger UI');
  });
});
