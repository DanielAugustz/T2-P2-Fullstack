const Carro = require('../models/Carro');

async function listar(req, res, next) {
  try {
    const carros = await Carro.find().sort({ createdAt: -1 });
    return res.json(carros);
  } catch (error) {
    return next(error);
  }
}

async function buscarPorId(req, res, next) {
  try {
    const carro = await Carro.findById(req.params.id);
    if (!carro) {
      return res.status(404).json({ error: 'Carro não encontrado' });
    }
    return res.json(carro);
  } catch (error) {
    return next(error);
  }
}

async function criar(req, res, next) {
  try {
    const carro = await Carro.create(req.body);
    return res.status(201).json(carro);
  } catch (error) {
    return next(error);
  }
}

async function atualizar(req, res, next) {
  try {
    const carro = await Carro.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!carro) {
      return res.status(404).json({ error: 'Carro não encontrado' });
    }
    return res.json(carro);
  } catch (error) {
    return next(error);
  }
}

async function remover(req, res, next) {
  try {
    const carro = await Carro.findByIdAndDelete(req.params.id);
    if (!carro) {
      return res.status(404).json({ error: 'Carro não encontrado' });
    }
    return res.status(204).send();
  } catch (error) {
    return next(error);
  }
}

module.exports = { listar, buscarPorId, criar, atualizar, remover };
