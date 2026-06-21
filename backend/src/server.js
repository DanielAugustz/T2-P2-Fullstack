require('dotenv').config();

const app = require('./app');
const { connectMongo } = require('./config/database');
const { sequelize } = require('./models/Usuario');

const PORT = process.env.PORT || 3000;

async function waitPostgres() {
  console.log('Aguardando PostgreSQL...');
  while (true) {
    try {
      await sequelize.authenticate();
      return;
    } catch {
      console.log('PostgreSQL indisponível - tentando novamente...');
      await new Promise((resolve) => setTimeout(resolve, 2000));
    }
  }
}

async function start() {
  await connectMongo();
  await waitPostgres();

  console.log('Sincronizando tabelas...');
  await sequelize.sync();

  app.listen(PORT, () => {
    console.log(`API rodando na porta ${PORT}`);
    console.log(`Swagger: http://localhost:${PORT}/api/docs`);
  });
}

start().catch((err) => {
  console.error('Falha ao iniciar servidor:', err);
  process.exit(1);
});
