const express = require('express');
const marcaRoupaController = require('../controllers/marcaRoupaController');
const validate = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');
const { marcaRoupaSchema, idParamSchema } = require('../validators/schemas');

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /marcas-roupa:
 *   get:
 *     summary: Lista marcas de roupa
 *     tags: [Marcas de Roupa]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de marcas
 */
router.get('/', marcaRoupaController.listar);

/**
 * @swagger
 * /marcas-roupa/{id}:
 *   get:
 *     summary: Busca marca de roupa por ID
 *     tags: [Marcas de Roupa]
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
 *         description: Marca encontrada
 */
router.get(
  '/:id',
  validate(idParamSchema, 'params'),
  marcaRoupaController.buscarPorId
);

/**
 * @swagger
 * /marcas-roupa:
 *   post:
 *     summary: Cria marca de roupa
 *     tags: [Marcas de Roupa]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome]
 *             properties:
 *               nome: { type: string }
 *               pais: { type: string }
 *     responses:
 *       201:
 *         description: Marca criada
 */
router.post('/', validate(marcaRoupaSchema), marcaRoupaController.criar);

/**
 * @swagger
 * /marcas-roupa/{id}:
 *   put:
 *     summary: Atualiza marca de roupa
 *     tags: [Marcas de Roupa]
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
 *         description: Marca atualizada
 */
router.put(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(marcaRoupaSchema),
  marcaRoupaController.atualizar
);

/**
 * @swagger
 * /marcas-roupa/{id}:
 *   delete:
 *     summary: Remove marca de roupa
 *     tags: [Marcas de Roupa]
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
 *         description: Marca removida
 */
router.delete(
  '/:id',
  validate(idParamSchema, 'params'),
  marcaRoupaController.remover
);

module.exports = router;
