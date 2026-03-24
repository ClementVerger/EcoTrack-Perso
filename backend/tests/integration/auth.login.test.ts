import request from 'supertest';
import app from '../../src/app';
import { sequelize, User, RefreshToken, Role } from '../../models';

describe('POST /api/auth/login', () => {
  const email = 'demo@ecotrack.fr';
  const password = 'demo1234';

  beforeAll(async () => {
    await sequelize.sync();
    // On récupère le rôle "citizen" pour garantir la cohérence avec la seed
    const role = await Role.findOne({ where: { name: 'citizen' } });
    const roleId = role ? role.id : 1;
    await User.create({
      email,
      password_hash: await require('bcryptjs').hash(password, 8),
      role_id: roleId,
      is_active: true,
    });
  });

  afterAll(async () => {
    await RefreshToken.destroy({ where: {} });
    await User.destroy({ where: { email } });
    await sequelize.close();
  });

  it('retourne un access_token et refresh_token pour credentials valides', async () => {
    const res = await request(app).post('/api/auth/login').send({ email, password });
    expect(res.status).toBe(200);
    expect(res.body.data.access_token).toBeDefined();
    expect(res.body.data.refresh_token).toBeDefined();
    expect(res.body.data.user).toMatchObject({ id: expect.anything(), role: expect.anything() });
  });

  it('retourne 401 pour mot de passe invalide', async () => {
    const res = await request(app).post('/api/auth/login').send({ email, password: 'wrongpass' });
    expect(res.status).toBe(401);
    expect(res.body.status).toBe('error');
  });

  it('retourne 401 pour email inconnu', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'notfound@ecotrack.fr', password });
    expect(res.status).toBe(401);
    expect(res.body.status).toBe('error');
  });

  it('retourne 400 pour payload invalide', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'bad', password: 'short' });
    expect(res.status).toBe(400);
  });
});
