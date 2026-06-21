const { Schema, model } = require('mongoose');

const marcaRoupaSchema = new Schema(
  {
    nome: { type: String, required: true, trim: true },
    pais: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = model('MarcaRoupa', marcaRoupaSchema);
