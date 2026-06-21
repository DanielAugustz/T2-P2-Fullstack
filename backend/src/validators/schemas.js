const Joi = require('joi');

const registerSchema = Joi.object({
  nome: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  senha: Joi.string().min(6).max(128).required(),
}).options({ stripUnknown: true });

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  senha: Joi.string().required(),
}).options({ stripUnknown: true });

const usuarioSchema = Joi.object({
  nome: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  senha: Joi.string().min(6).max(128).required(),
  role: Joi.string().valid('user', 'admin').optional(),
}).options({ stripUnknown: true });

const usuarioUpdateSchema = Joi.object({
  nome: Joi.string().min(2).max(100).optional(),
  email: Joi.string().email().optional(),
  senha: Joi.string().min(6).max(128).optional(),
  role: Joi.string().valid('user', 'admin').optional(),
})
  .min(1)
  .options({ stripUnknown: true });

const carroSchema = Joi.object({
  modelo: Joi.string().min(1).max(100).required(),
  ano: Joi.number().integer().min(1900).max(2100).required(),
  cor: Joi.string().max(50).optional(),
}).options({ stripUnknown: true });

const motoSchema = Joi.object({
  modelo: Joi.string().min(1).max(100).required(),
  cilindrada: Joi.number().integer().min(50).required(),
  cor: Joi.string().max(50).optional(),
}).options({ stripUnknown: true });

const marcaRoupaSchema = Joi.object({
  nome: Joi.string().min(1).max(100).required(),
  pais: Joi.string().max(100).optional(),
}).options({ stripUnknown: true });

const idParamSchema = Joi.object({
  id: Joi.string().hex().length(24).required(),
});

const usuarioIdParamSchema = Joi.object({
  id: Joi.number().integer().positive().required(),
});

module.exports = {
  registerSchema,
  loginSchema,
  usuarioSchema,
  usuarioUpdateSchema,
  carroSchema,
  motoSchema,
  marcaRoupaSchema,
  idParamSchema,
  usuarioIdParamSchema,
};
