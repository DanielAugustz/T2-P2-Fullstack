const request = require('supertest');
const app = require('../../src/app');
const { seedUser } = require('../setup');

let userToken;

beforeEach(async () => {
  await seedUser();

  const userLogin = await request(app).post('/api/auth/login').send({
    email: 'user@test.com',
    senha: 'user123',
  });
  userToken = userLogin.body.token;
});

describe('Carros - Integração CRUD', () => {
  it('POST /api/carros - cria carro autenticado', async () => {
    const res = await request(app)
      .post('/api/carros')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'Civic', ano: 2022, cor: 'preto' });

    expect(res.status).toBe(201);
    expect(res.body.modelo).toBe('Civic');
    expect(res.body._id).toBeDefined();
  });

  it('GET /api/carros - lista carros', async () => {
    await request(app)
      .post('/api/carros')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'Corolla', ano: 2020 });

    const res = await request(app)
      .get('/api/carros')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
  });

  it('GET /api/carros/:id - busca por id', async () => {
    const criado = await request(app)
      .post('/api/carros')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'Gol', ano: 2019 });

    const res = await request(app)
      .get(`/api/carros/${criado.body._id}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.modelo).toBe('Gol');
  });

  it('PUT /api/carros/:id - atualiza carro', async () => {
    const criado = await request(app)
      .post('/api/carros')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'Onix', ano: 2021 });

    const res = await request(app)
      .put(`/api/carros/${criado.body._id}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'Onix Plus', ano: 2023, cor: 'branco' });

    expect(res.status).toBe(200);
    expect(res.body.modelo).toBe('Onix Plus');
  });

  it('DELETE /api/carros/:id - remove carro', async () => {
    const criado = await request(app)
      .post('/api/carros')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'HB20', ano: 2018 });

    const res = await request(app)
      .delete(`/api/carros/${criado.body._id}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(204);
  });

  it('GET /api/carros - retorna 401 sem token', async () => {
    const res = await request(app).get('/api/carros');
    expect(res.status).toBe(401);
  });

  it('GET /api/carros/:id - retorna 404 para id inexistente', async () => {
    const res = await request(app)
      .get('/api/carros/507f1f77bcf86cd799439011')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(404);
  });
});
