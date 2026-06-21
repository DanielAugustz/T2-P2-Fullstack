const express = require('express');
const usuarioController = require('../controllers/usuarioController');
const validate = require('../middlewares/validate');
const { authenticate, authorize } = require('../middlewares/auth');
const {
  usuarioSchema,
  usuarioUpdateSchema,
  usuarioIdParamSchema,
} = require('../validators/schemas');

const router = express.Router();

router.use(authenticate);

/**
 * @swagger
 * /usuarios:
 *   get:
 *     summary: Lista usuários
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de usuários
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Usuario'
 *       401:
 *         description: Token ausente ou inválido
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/', usuarioController.listar);

/**
 * @swagger
 * /usuarios/{id}:
 *   get:
 *     summary: Busca usuário por ID
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuário encontrado
 */
router.get(
  '/:id',
  validate(usuarioIdParamSchema, 'params'),
  usuarioController.buscarPorId
);

/**
 * @swagger
 * /usuarios:
 *   post:
 *     summary: Cria usuário (admin pode definir role)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, email, senha]
 *             properties:
 *               nome: { type: string }
 *               email: { type: string }
 *               senha: { type: string }
 *               role: { type: string, enum: [user, admin] }
 *     responses:
 *       201:
 *         description: Usuário criado
 */
router.post('/', validate(usuarioSchema), usuarioController.criar);

/**
 * @swagger
 * /usuarios/{id}:
 *   put:
 *     summary: Atualiza usuário
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Usuário atualizado
 */
router.put(
  '/:id',
  validate(usuarioIdParamSchema, 'params'),
  validate(usuarioUpdateSchema),
  usuarioController.atualizar
);

/**
 * @swagger
 * /usuarios/{id}:
 *   delete:
 *     summary: Remove usuário (somente admin)
 *     tags: [Usuários]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Usuário removido
 */
router.delete(
  '/:id',
  authorize('admin'),
  validate(usuarioIdParamSchema, 'params'),
  usuarioController.remover
);

module.exports = router;
