const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models/Usuario');

function sanitizeUsuario(usuario) {
  const data = usuario.toJSON();
  const { senha, ...rest } = data;
  return rest;
}

function signToken(usuario) {
  return jwt.sign(
    { id: usuario.id, email: usuario.email, role: usuario.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );
}

async function register(req, res, next) {
  try {
    const { nome, email, senha } = req.body;
    const senhaHash = await bcrypt.hash(senha, 10);

    const usuario = await Usuario.create({
      nome,
      email,
      senha: senhaHash,
      role: 'user',
    });

    const token = signToken(usuario);
    return res.status(201).json({
      token,
      usuario: sanitizeUsuario(usuario),
    });
  } catch (error) {
    return next(error);
  }
}

async function login(req, res, next) {
  try {
    const { email, senha } = req.body;
    const usuario = await Usuario.findOne({ where: { email } });

    if (!usuario) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const senhaValida = await bcrypt.compare(senha, usuario.senha);
    if (!senhaValida) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    const token = signToken(usuario);
    return res.json({
      token,
      usuario: sanitizeUsuario(usuario),
    });
  } catch (error) {
    return next(error);
  }
}

module.exports = { register, login };
