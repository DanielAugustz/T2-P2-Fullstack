const request = require('supertest');
const app = require('../../src/app');
const { seedUser } = require('../setup');

describe('Auth - Integração', () => {
  it('POST /api/auth/register - cadastra usuário', async () => {
    const res = await request(app).post('/api/auth/register').send({
      nome: 'João Silva',
      email: 'joao@test.com',
      senha: '123456',
    });

    expect(res.status).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.usuario.email).toBe('joao@test.com');
    expect(res.body.usuario.role).toBe('user');
    expect(res.body.usuario.senha).toBeUndefined();
  });

  it('POST /api/auth/register - rejeita mass assignment de role admin', async () => {
    const res = await request(app).post('/api/auth/register').send({
      nome: 'Atacante',
      email: 'hack@test.com',
      senha: '123456',
      role: 'admin',
    });

    expect(res.status).toBe(201);
    expect(res.body.usuario.role).toBe('user');
  });

  it('POST /api/auth/login - autentica com credenciais válidas', async () => {
    await request(app).post('/api/auth/register').send({
      nome: 'Maria',
      email: 'maria@test.com',
      senha: '123456',
    });

    const res = await request(app).post('/api/auth/login').send({
      email: 'maria@test.com',
      senha: '123456',
    });

    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('POST /api/auth/login - retorna 401 com senha incorreta', async () => {
    await seedUser();

    const res = await request(app).post('/api/auth/login').send({
      email: 'user@test.com',
      senha: 'senhaerrada',
    });

    expect(res.status).toBe(401);
  });

  it('GET /api/carros - retorna 401 sem autenticação', async () => {
    const res = await request(app).get('/api/carros');
    expect(res.status).toBe(401);
  });
});
