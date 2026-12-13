require('dotenv').config();
const express = require('express');
const cors = require('cors');
const Joi = require('joi');
const Knex = require('knex');
const { Model } = require('objection');
const knexConfig = require('./knexfile');
const Pais = require('./src/models/Pais');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(cors());
app.use(express.json());

const knex = Knex(knexConfig.development);
Model.knex(knex);

// Esquema de validación Joi para crear y actualizar países
const paisSchema = Joi.object({
  nombre: Joi.string().trim().min(2).max(100).required().messages({
    'string.empty': 'El nombre del país es obligatorio.',
    'string.min': 'El nombre debe tener al menos 2 caracteres.',
    'any.required': 'El campo nombre es obligatorio.',
  }),
  capital: Joi.string().trim().min(2).max(100).required().messages({
    'string.empty': 'La capital es obligatoria.',
    'any.required': 'El campo capital es obligatorio.',
  }),
  continente: Joi.string()
    .valid('América', 'Europa', 'Asia', 'África', 'Oceanía', 'Antártida')
    .required()
    .messages({
      'any.only': 'El continente debe ser América, Europa, Asia, África, Oceanía o Antártida.',
      'any.required': 'El campo continente es obligatorio.',
    }),
  codigo_iso: Joi.string().trim().uppercase().length(3).pattern(/^[A-Z]{3}$/).required().messages({
    'string.length': 'El código ISO debe tener exactamente 3 letras (ej. ECU).',
    'string.pattern.base': 'El código ISO solo puede contener 3 letras mayúsculas.',
    'any.required': 'El campo codigo_iso es obligatorio.',
  }),
  moneda: Joi.string().trim().min(2).max(50).required().messages({
    'string.empty': 'La moneda es obligatoria.',
    'any.required': 'El campo moneda es obligatorio.',
  }),
  idioma: Joi.string().trim().min(2).max(50).required().messages({
    'string.empty': 'El idioma es obligatorio.',
    'any.required': 'El campo idioma es obligatorio.',
  }),
  poblacion: Joi.number().integer().min(1).required().messages({
    'number.base': 'La población debe ser un número entero válido.',
    'number.min': 'La población debe ser mayor a 0.',
    'any.required': 'El campo poblacion es obligatorio.',
  }),
});

// Middleware para detectar fallos parciales en MySQL y responder 503 sin tumbar el servidor
function manejarErrorBD(err, res) {
  console.error('Error en operación de base de datos:', err.code || err.message);

  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(400).json({
      error: 'Ya existe un país registrado con ese nombre o código ISO.',
    });
  }

  return res.status(503).json({
    error: 'Servicio temporalmente no disponible: no hay conexión con la base de datos MySQL.',
    detalle: err.code || 'DB_UNAVAILABLE',
  });
}

// GET /api - Saludo inicial
app.get('/api', (req, res) => {
  res.json({
    mensaje: 'API REST de Gestión de Países - Agencia de Viajes (Sistema Distribuido)',
    version: '1.0.0',
  });
});

// GET /api/salud - Estado del backend y conexión con MySQL
app.get('/api/salud', async (req, res) => {
  try {
    await knex.raw('SELECT 1');
    res.json({
      estado: 'ok',
      backend: 'activo',
      base_datos: 'conectada',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(503).json({
      estado: 'degradado',
      backend: 'activo',
      base_datos: 'desconectada',
      mensaje: 'No se puede establecer conexión con el contenedor MySQL.',
    });
  }
});

// GET /api/pais - Lista todos los países
app.get('/api/pais', async (req, res) => {
  try {
    const paises = await Pais.query().orderBy('id', 'asc');
    res.json(paises);
  } catch (err) {
    manejarErrorBD(err, res);
  }
});

// GET /api/pais/:id - Detalle de un país (404 si no existe)
app.get('/api/pais/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El ID proporcionado no es válido.' });
  }

  try {
    const pais = await Pais.query().findById(id);
    if (!pais) {
      return res.status(404).json({ error: `País con ID ${id} no encontrado.` });
    }
    res.json(pais);
  } catch (err) {
    manejarErrorBD(err, res);
  }
});

// POST /api/pais - Crea un país validando con Joi
app.post('/api/pais', async (req, res) => {
  const { error, value } = paisSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      error: 'Datos de validación inválidos.',
      detalles: error.details.map((d) => d.message),
    });
  }

  try {
    const nuevoPais = await Pais.query().insert(value);
    res.status(201).json(nuevoPais);
  } catch (err) {
    manejarErrorBD(err, res);
  }
});

// PUT /api/pais/:id - Actualiza un país validando con Joi
app.put('/api/pais/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El ID proporcionado no es válido.' });
  }

  const { error, value } = paisSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return res.status(400).json({
      error: 'Datos de validación inválidos.',
      detalles: error.details.map((d) => d.message),
    });
  }

  try {
    const actualizado = await Pais.query().patchAndFetchById(id, value);
    if (!actualizado) {
      return res.status(404).json({ error: `País con ID ${id} no encontrado.` });
    }
    res.json(actualizado);
  } catch (err) {
    manejarErrorBD(err, res);
  }
});

// DELETE /api/pais/:id - Elimina un país
app.delete('/api/pais/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'El ID proporcionado no es válido.' });
  }

  try {
    const eliminados = await Pais.query().deleteById(id);
    if (!eliminados) {
      return res.status(404).json({ error: `País con ID ${id} no encontrado.` });
    }
    res.json({ mensaje: `País con ID ${id} eliminado correctamente.` });
  } catch (err) {
    manejarErrorBD(err, res);
  }
});

// Inicializar migraciones, seeds y arrancar el servidor
async function iniciarServidor() {
  try {
    console.log('Ejecutando migraciones de Knex...');
    await knex.migrate.latest();
    console.log('Ejecutando seeds iniciales de Knex...');
    await knex.seed.run();
    console.log('Base de datos lista.');
  } catch (err) {
    console.error('Aviso al inicializar migraciones/seeds:', err.message);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend de países escuchando en http://0.0.0.0:${PORT}`);
  });
}

iniciarServidor();
