const bcrypt = require('bcryptjs');
const { Usuario } = require('../models/Usuario');

function sanitizeUsuario(usuario) {
  const data = usuario.toJSON();
  const { senha, ...rest } = data;
  return rest;
}

async function listar(req, res, next) {
  try {
    const usuarios = await Usuario.findAll({ order: [['id', 'ASC']] });
    return res.json(usuarios.map(sanitizeUsuario));
  } catch (error) {
    return next(error);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const usuario = await Usuario.findByPk(req.params.id);

    if (!usuario) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    return res.json(sanitizeUsuario(usuario));
  } catch (error) {
    return next(error);
  }
}

async function criar(req, res, next) {
  try {
    const { nome, email, senha, role } = req.body;
    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await Usuario.create({
      nome,
      email,
      senha: senhaHash,
      role: req.user.role === 'admin' && role ? role : 'user',
    });

    return res.status(201).json(sanitizeUsuario(usuario));
  } catch (error) {
    return next(error);
  }
}

async function atualizar(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existente = await Usuario.findByPk(id);

    if (!existente) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    if (req.user.role !== 'admin' && req.user.id !== id) {
      return res.status(403).json({ error: 'Acesso negado' });
    }

    const data = { ...req.body };
    if (data.senha) {
      data.senha = await bcrypt.hash(data.senha, 10);
    }
    if (req.user.role !== 'admin') {
      delete data.role;
    }

    await existente.update(data);
    return res.json(sanitizeUsuario(existente));
  } catch (error) {
    return next(error);
  }
}

async function remover(req, res, next) {
  try {
    const id = Number(req.params.id);
    const existente = await Usuario.findByPk(id);

    if (!existente) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    await existente.destroy();
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = { listar, buscarPorId, criar, atualizar, remover };
