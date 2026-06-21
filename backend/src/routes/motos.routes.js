const express = require('express');
const motoController = require('../controllers/motoController');
const validate = require('../middlewares/validate');
const { authenticate } = require('../middlewares/auth');
const { motoSchema, idParamSchema } = require('../validators/schemas');

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /motos:
 *   get:
 *     summary: Lista motos
 *     tags: [Motos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de motos
 */
router.get('/', motoController.listar);

/**
 * @swagger
 * /motos/{id}:
 *   get:
 *     summary: Busca moto por ID
 *     tags: [Motos]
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
 *         description: Moto encontrada
 */
router.get('/:id', validate(idParamSchema, 'params'), motoController.buscarPorId);

/**
 * @swagger
 * /motos:
 *   post:
 *     summary: Cria moto
 *     tags: [Motos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [modelo, cilindrada]
 *             properties:
 *               modelo: { type: string }
 *               cilindrada: { type: integer }
 *               cor: { type: string }
 *     responses:
 *       201:
 *         description: Moto criada
 */
router.post('/', validate(motoSchema), motoController.criar);

/**
 * @swagger
 * /motos/{id}:
 *   put:
 *     summary: Atualiza moto
 *     tags: [Motos]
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
 *         description: Moto atualizada
 */
router.put(
  '/:id',
  validate(idParamSchema, 'params'),
  validate(motoSchema),
  motoController.atualizar
);

/**
 * @swagger
 * /motos/{id}:
 *   delete:
 *     summary: Remove moto
 *     tags: [Motos]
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
 *         description: Moto removida
 */
router.delete(
  '/:id',
  validate(idParamSchema, 'params'),
  motoController.remover
);

module.exports = router;
