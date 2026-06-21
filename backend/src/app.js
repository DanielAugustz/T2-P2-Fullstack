require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoSanitize = require('express-mongo-sanitize');
const rateLimit = require('express-rate-limit');
const swaggerUi = require('swagger-ui-express');

const swaggerSpec = require('./config/swagger');
const errorHandler = require('./middlewares/errorHandler');

const authRoutes = require('./routes/auth.routes');
const usuarioRoutes = require('./routes/usuarios.routes');
const carroRoutes = require('./routes/carros.routes');
const motoRoutes = require('./routes/motos.routes');
const marcasRoupaRoutes = require('./routes/marcasRoupa.routes');

const app = express();

app.disable('x-powered-by');

app.use(helmet());
app.use(cors());
app.use(morgan(process.env.NODE_ENV === 'test' ? 'tiny' : 'combined'));
app.use(express.json({ limit: '10kb' }));
app.use(mongoSanitize());

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: { error: 'Muitas tentativas. Tente novamente mais tarde.' },
  standardHeaders: true,
  legacyHeaders: false,
});

const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use(globalLimiter);

app.use(
  '/api/docs',
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
      persistAuthorization: true,
    },
    customSiteTitle: 'P2 Fabricio - API',
    customCss: `
      .swagger-ui .information-container::before {
        content: "IMPORTANTE: rotas protegidas exigem token JWT. Faça login em POST /auth/login, copie o token e clique em Authorize (cadeado verde no topo). Cole SOMENTE o token, sem a palavra Bearer.";
        display: block;
        padding: 12px 16px;
        margin-bottom: 16px;
        background: #fef3c7;
        border: 1px solid #f59e0b;
        border-radius: 4px;
        color: #92400e;
        font-size: 14px;
        line-height: 1.5;
      }
    `,
  })
);

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/carros', carroRoutes);
app.use('/api/motos', motoRoutes);
app.use('/api/marcas-roupa', marcasRoupaRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});

app.use(errorHandler);

module.exports = app;
