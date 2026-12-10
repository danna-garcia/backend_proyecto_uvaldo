const express = require('express');

const router = express.Router();

const {
  obtenerGrupos
} = require('../controllers/grupos.controller');

router.get('/', obtenerGrupos);

module.exports = router;