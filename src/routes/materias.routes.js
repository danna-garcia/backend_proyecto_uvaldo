const express = require("express");

const router = express.Router();

const {
    obtenerMaterias,
    crearMateria,
    actualizarMateria,
    eliminarMateria
} = require("../controllers/materias.controller");

router.get("/", obtenerMaterias);

router.post("/", crearMateria);

router.put("/:id", actualizarMateria);

router.delete("/:id", eliminarMateria);

module.exports = router;