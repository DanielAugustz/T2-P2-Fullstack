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

describe('Motos - Integração CRUD', () => {
  it('POST /api/motos - cria moto', async () => {
    const res = await request(app)
      .post('/api/motos')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'CG 160', cilindrada: 160, cor: 'vermelha' });

    expect(res.status).toBe(201);
    expect(res.body.modelo).toBe('CG 160');
  });

  it('GET /api/motos - lista motos', async () => {
    await request(app)
      .post('/api/motos')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'Fazer 250', cilindrada: 250 });

    const res = await request(app)
      .get('/api/motos')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.length).toBe(1);
  });

  it('GET /api/motos/:id - busca por id', async () => {
    const criada = await request(app)
      .post('/api/motos')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'Biz 125', cilindrada: 125 });

    const res = await request(app)
      .get(`/api/motos/${criada.body._id}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(200);
    expect(res.body.modelo).toBe('Biz 125');
  });

  it('PUT /api/motos/:id - atualiza moto', async () => {
    const criada = await request(app)
      .post('/api/motos')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'XRE 300', cilindrada: 300 });

    const res = await request(app)
      .put(`/api/motos/${criada.body._id}`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'XRE 300 Adventure', cilindrada: 300, cor: 'preta' });

    expect(res.status).toBe(200);
    expect(res.body.modelo).toBe('XRE 300 Adventure');
  });

  it('DELETE /api/motos/:id - remove moto', async () => {
    const criada = await request(app)
      .post('/api/motos')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'Pop 110i', cilindrada: 110 });

    const res = await request(app)
      .delete(`/api/motos/${criada.body._id}`)
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.status).toBe(204);
  });

  it('POST /api/motos - retorna 400 com dados inválidos', async () => {
    const res = await request(app)
      .post('/api/motos')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ modelo: 'Sem cilindrada' });

    expect(res.status).toBe(400);
  });
});
