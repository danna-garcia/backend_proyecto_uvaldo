const express = require('express');

const router = express.Router();

const {
  obtenerProfesores
} = require('../controllers/usuarios.controller');

router.get(
  '/profesores',
  obtenerProfesores
);

module.exports = router;