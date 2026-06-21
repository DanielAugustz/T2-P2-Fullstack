const { Schema, model } = require('mongoose');

const motoSchema = new Schema(
  {
    modelo: { type: String, required: true, trim: true },
    cilindrada: { type: Number, required: true, min: 50 },
    cor: { type: String, trim: true },
  },
  { timestamps: true }
);

module.exports = model('Moto', motoSchema);
