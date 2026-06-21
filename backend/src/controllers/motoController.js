const Moto = require('../models/Moto');

async function listar(req, res, next) {
  try {
    const motos = await Moto.find().sort({ createdAt: -1 });
    return res.json(motos);
  } catch (error) {
    return next(error);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const moto = await Moto.findById(req.params.id);
    if (!moto) {
      return res.status(404).json({ error: 'Moto não encontrada' });
    }
    return res.json(moto);
  } catch (error) {
    return next(error);
  }
}

async function criar(req, res, next) {
  try {
    const moto = await Moto.create(req.body);
    return res.status(201).json(moto);
  } catch (error) {
    return next(error);
  }
}

async function atualizar(req, res, next) {
  try {
    const moto = await Moto.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!moto) {
      return res.status(404).json({ error: 'Moto não encontrada' });
    }
    return res.json(moto);
  } catch (error) {
    return next(error);
  }
}

async function remover(req, res, next) {
  try {
    const moto = await Moto.findByIdAndDelete(req.params.id);
    if (!moto) {
      return res.status(404).json({ error: 'Moto não encontrada' });
    }
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = { listar, buscarPorId, criar, atualizar, remover };
