const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================
// Conexión a MongoDB
// ==============================
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/chainsawman';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => console.error('Error al conectar MongoDB:', err));

// ==============================
// Modelo Personaje
// ==============================
const personajeSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  introduccion: { type: String, required: true },
  poderes: { type: String, required: true },
  primera_aparicion: { type: Number, required: true },
  popularidad: { type: Number, required: true }
});

const Personaje = mongoose.model('Personaje', personajeSchema);

// ==============================
// Carga inicial desde JSON (SEED)
// ==============================
async function seedDatabase() {
  try {
    const count = await Personaje.countDocuments();

    if (count === 0) {
      const jsonPath = path.join(__dirname, 'data', 'personajes.json');

      if (!fs.existsSync(jsonPath)) {
        console.error('Archivo personajes.json no encontrado');
        return;
      }

      const data = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
      await Personaje.insertMany(data);

      console.log('Base de datos poblada desde personajes.json');
    } else {
      console.log('La base de datos ya contiene datos');
    }
  } catch (error) {
    console.error('Error al hacer seed de la base de datos:', error);
  }
}

// ==============================
// Rutas API REST
// ==============================

app.use(express.static('public'));

app.get('/api/personajes', async (req, res) => {
  const personajes = await Personaje.find();
  res.json(personajes);
});

app.get('/api/personajes/:id', async (req, res) => {
  const personaje = await Personaje.findById(req.params.id);
  res.json(personaje);
});

app.post('/api/personajes', async (req, res) => {
  const personaje = new Personaje(req.body);
  await personaje.save();
  res.json(personaje);
});

app.put('/api/personajes/:id', async (req, res) => {
  const personaje = await Personaje.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(personaje);
});

app.delete('/api/personajes/:id', async (req, res) => {
  await Personaje.findByIdAndDelete(req.params.id);
  res.json({ mensaje: 'Personaje eliminado' });
});

// ==============================
// Servidor
// ==============================
const PORT = 3000;

mongoose.connection.once('open', async () => {
  await seedDatabase();

  app.listen(PORT, () => {
    console.log(`Servidor activo en http://localhost:${PORT}`);
  });
});
