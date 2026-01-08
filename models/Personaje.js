const mongoose = require('mongoose');

const personajeSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true
  },
  introduccion: {
    type: String,
    required: true
  },
  contratos: {
    type: [String],
    required: true
  },
  primeraAparicion: {
    type: Number,
    required: true
  },
  popularidad: {
    type: Number,
    min: 1,
    max: 10,
    required: true
  }
});

module.exports = mongoose.model('Personaje', personajeSchema);
