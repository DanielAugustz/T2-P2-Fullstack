const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Veículos e Usuários',
      version: '1.0.0',
      description:
        'API com CRUD NoSQL (carro, moto, marca de roupa) e CRUD SQL (usuários), autenticação JWT e práticas OWASP.\n\n' +
        '**Como autenticar no Swagger:**\n' +
        '1. Use `POST /auth/login` ou `POST /auth/register` (não precisa de token).\n' +
        '2. Copie o valor de `token` da resposta.\n' +
        '3. Clique em **Authorize** (cadeado) e cole **somente o token** (sem "Bearer").\n' +
        '4. Agora teste as rotas protegidas.',
    },
    servers: [{ url: '/api', description: 'API base' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Carro: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            modelo: { type: 'string' },
            ano: { type: 'integer' },
            cor: { type: 'string' },
          },
        },
        Moto: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            modelo: { type: 'string' },
            cilindrada: { type: 'integer' },
            cor: { type: 'string' },
          },
        },
        MarcaRoupa: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            nome: { type: 'string' },
            pais: { type: 'string' },
          },
        },
        Usuario: {
          type: 'object',
          properties: {
            id: { type: 'integer' },
            nome: { type: 'string' },
            email: { type: 'string' },
            role: { type: 'string', enum: ['user', 'admin'] },
          },
        },
        AuthResponse: {
          type: 'object',
          properties: {
            token: { type: 'string' },
            usuario: { $ref: '#/components/schemas/Usuario' },
          },
        },
        Error: {
          type: 'object',
          properties: {
            error: { type: 'string' },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

module.exports = swaggerJsdoc(options);
