const express = require('express');
const router = express.Router();
const Personaje = require('../models/Personaje');

// Obtener todos los personajes
router.get('/', async (req, res) => {
  const personajes = await Personaje.find();
  res.json(personajes);
});

// Obtener un personaje por ID
router.get('/:id', async (req, res) => {
  const personaje = await Personaje.findById(req.params.id);
  res.json(personaje);
});

// Crear personaje (para pruebas / ampliación)
router.post('/', async (req, res) => {
  const nuevoPersonaje = new Personaje(req.body);
  await nuevoPersonaje.save();
  res.json(nuevoPersonaje);
});

module.exports = router;
