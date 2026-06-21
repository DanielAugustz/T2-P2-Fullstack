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

describe('Marcas de Roupa - Integração CRUD', () => {
  it('POST /api/marcas-roupa - cria marca', async () => {
    const res = await request(app)
      .post('/api/marcas-roupa')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nome: 'Nike', pais: 'EUA' });

    expect(res.status).toBe(201);
    expect(res.body.nome).toBe('Nike');
  });

  it('GET /api/marcas-roupa - lista marcas', async () => {
    await request(app)
      .post('/api/marcas-roupa')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nome: 'Adidas', pais: 'Alemanha' });

    const res = await request(app)
      .get('/api/marcas-roupa')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
  });

  it('GET /api/marcas-roupa/:id - busca por id', async () => {
    const criada = await request(app)
      .post('/api/marcas-roupa')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nome: 'Puma', pais: 'Alemanha' });

    const res = await request(app)
      .get(`/api/marcas-roupa/${criada.body._id}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.nome).toBe('Puma');
  });

  it('PUT /api/marcas-roupa/:id - atualiza marca', async () => {
    const criada = await request(app)
      .post('/api/marcas-roupa')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nome: 'Zara', pais: 'Espanha' });

    const res = await request(app)
      .put(`/api/marcas-roupa/${criada.body._id}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nome: 'Zara Home', pais: 'Espanha' });

    expect(res.status).toBe(200);
    expect(res.body.nome).toBe('Zara Home');
  });

  it('DELETE /api/marcas-roupa/:id - remove marca', async () => {
    const criada = await request(app)
      .post('/api/marcas-roupa')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ nome: 'H&M', pais: 'Suécia' });

    const res = await request(app)
      .delete(`/api/marcas-roupa/${criada.body._id}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(204);
  });

  it('GET /api/marcas-roupa - retorna 401 sem token', async () => {
    const res = await request(app).get('/api/marcas-roupa');
    expect(res.status).toBe(401);
  });
});
