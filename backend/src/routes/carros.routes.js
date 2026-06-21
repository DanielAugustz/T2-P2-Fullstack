const express = require('express');
const carroController = require('../controllers/carroController');
const validate = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');
const { carroSchema, idParamSchema } = require('../validators/schemas');

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /carros:
 *   get:
 *     summary: Lista carros
 *     tags: [Carros]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de carros
 */
router.get('/', carroController.listar);

/**
 * @swagger
 * /carros/{id}:
 *   get:
 *     summary: Busca carro por ID
 *     tags: [Carros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Carro encontrado
 */
router.get('/:id', validate(idParamSchema, 'params'), carroController.buscarPorId);

/**
 * @swagger
 * /carros:
 *   post:
 *     summary: Cria carro
 *     tags: [Carros]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [modelo, ano]
 *             properties:
 *               modelo: { type: string }
 *               ano: { type: integer }
 *               cor: { type: string }
 *     responses:
 *       201:
 *         description: Carro criado
 */
router.post('/', validate(carroSchema), carroController.criar);

/**
 * @swagger
 * /carros/{id}:
 *   put:
 *     summary: Atualiza carro
 *     tags: [Carros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Carro atualizado
 */
router.put(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(carroSchema),
  carroController.atualizar
);

/**
 * @swagger
 * /carros/{id}:
 *   delete:
 *     summary: Remove carro
 *     tags: [Carros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Carro removido
 */
router.delete(
  '/:id',
  validate(idParamSchema, 'params'),
  carroController.remover
);

module.exports = router;
