const MarcaRoupa = require('../models/MarcaRoupa');

async function listar(req, res, next) {
  try {
    const marcas = await MarcaRoupa.find().sort({ createdAt: -1 });
    return res.json(marcas);
  } catch (error) {
    return next(error);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const marca = await MarcaRoupa.findById(req.params.id);
    if (!marca) {
      return res.status(404).json({ error: 'Marca de roupa não encontrada' });
    }
    return res.json(marca);
  } catch (error) {
    return next(error);
  }
}

async function criar(req, res, next) {
  try {
    const marca = await MarcaRoupa.create(req.body);
    return res.status(201).json(marca);
  } catch (error) {
    return next(error);
  }
}

async function atualizar(req, res, next) {
  try {
    const marca = await MarcaRoupa.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!marca) {
      return res.status(404).json({ error: 'Marca de roupa não encontrada' });
    }
    return res.json(marca);
  } catch (error) {
    return next(error);
  }
}

async function remover(req, res, next) {
  try {
    const marca = await MarcaRoupa.findByIdAndDelete(req.params.id);
    if (!marca) {
      return res.status(404).json({ error: 'Marca de roupa não encontrada' });
    }
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = { listar, buscarPorId, criar, atualizar, remover };
