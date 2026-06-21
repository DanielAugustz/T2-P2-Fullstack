require('dotenv').config({ path: '.env' });

process.env.NODE_ENV = 'test';

const bcrypt = require('bcryptjs');
const { connectMongo } = require('../src/config/database');
const { sequelize, Usuario } = require('../src/models/Usuario');
const Carro = require('../src/models/Carro');
const Moto = require('../src/models/Moto');
const MarcaRoupa = require('../src/models/MarcaRoupa');

beforeAll(async () => {
  await connectMongo();
  await sequelize.authenticate();
  await sequelize.sync();
});

beforeEach(async () => {
  await Carro.deleteMany({});
  await Moto.deleteMany({});
  await MarcaRoupa.deleteMany({});
  await Usuario.destroy({ where: {}, truncate: true, restartIdentity: true });
});

afterAll(async () => {
  await sequelize.close();
  const mongoose = require('mongoose');
  await mongoose.disconnect();
});

async function seedAdmin() {
  const senhaHash = await bcrypt.hash('admin123', 10);
  return Usuario.create({
    nome: 'Admin',
    email: 'admin@test.com',
    senha: senhaHash,
    role: 'admin',
  });
}

async function seedUser() {
  const senhaHash = await bcrypt.hash('user123', 10);
  return Usuario.create({
    nome: 'Usuario',
    email: 'user@test.com',
    senha: senhaHash,
    role: 'user',
  });
}

module.exports = { seedAdmin, seedUser };
