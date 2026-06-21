const request = require('supertest');
const app = require('../../src/app');
const { seedAdmin, seedUser } = require('../setup');

let userToken;
let adminToken;
let userId;

beforeEach(async () => {
  const user = await seedUser();
  await seedAdmin();
  userId = user.id;

  const userLogin = await request(app).post('/api/auth/login').send({
    email: 'user@test.com',
    senha: 'user123',
  });
  userToken = userLogin.body.token;

  const adminLogin = await request(app).post('/api/auth/login').send({
    email: 'admin@test.com',
    senha: 'admin123',
  });
  adminToken = adminLogin.body.token;
});

describe('Usuários - Integração CRUD', () => {
  it('GET /api/usuarios - lista usuários autenticado', async () => {
    const res = await request(app)
      .get('/api/usuarios')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body[0].senha).toBeUndefined();
  });

  it('GET /api/usuarios/:id - busca por id', async () => {
    const res = await request(app)
      .get(`/api/usuarios/${userId}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.email).toBe('user@test.com');
  });

  it('POST /api/usuarios - cria usuário', async () => {
    const res = await request(app)
      .post('/api/usuarios')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        nome: 'Novo Usuario',
        email: 'novo@test.com',
        senha: '123456',
      });

    expect(res.status).toBe(201);
    expect(res.body.role).toBe('user');
  });

  it('POST /api/usuarios - admin pode criar com role admin', async () => {
    const res = await request(app)
      .post('/api/usuarios')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        nome: 'Outro Admin',
        email: 'admin2@test.com',
        senha: '123456',
        role: 'admin',
      });

    expect(res.status).toBe(201);
    expect(res.body.role).toBe('admin');
  });

  it('PUT /api/usuarios/:id - usuário atualiza próprio perfil', async () => {
    const res = await request(app)
      .put(`/api/usuarios/${userId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nome: 'Usuario Atualizado' });

    expect(res.status).toBe(200);
    expect(res.body.nome).toBe('Usuario Atualizado');
  });

  it('PUT /api/usuarios/:id - user não pode alterar role', async () => {
    const res = await request(app)
      .put(`/api/usuarios/${userId}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ role: 'admin' });

    expect(res.status).toBe(200);
    expect(res.body.role).toBe('user');
  });

  it('DELETE /api/usuarios/:id - user comum recebe 403', async () => {
    const res = await request(app)
      .delete(`/api/usuarios/${userId}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(403);
  });

  it('DELETE /api/usuarios/:id - admin remove usuário', async () => {
    const res = await request(app)
      .delete(`/api/usuarios/${userId}`)
      .set('Authorization', `Bearer ${adminToken}`);

    expect(res.status).toBe(204);
  });

  it('GET /api/usuarios - retorna 401 sem token', async () => {
    const res = await request(app).get('/api/usuarios');
    expect(res.status).toBe(401);
  });
});
