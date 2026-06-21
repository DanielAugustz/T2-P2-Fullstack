const { Schema, model } = require('mongoose');

const carroSchema = new Schema(
  {
    modelo: { type: String, required: true, trim: true },
    ano: { type: Number, required: true, min: 1900, max: 2100 },
    cor: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = model('Carro', carroSchema);
