function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ error: 'Registro duplicado' });
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  const status = err.status || 500;
  const message =
    process.env.NODE_ENV === 'production'
      ? 'Erro interno do servidor'
      : err.message;

  return res.status(status).json({ error: message });
}

module.exports = errorHandler;
