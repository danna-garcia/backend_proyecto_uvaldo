const express = require("express");

const router = express.Router();

const {
    obtenerHorarios,
    crearHorario,
    actualizarHorario,
    eliminarHorario
} = require("../controllers/horarios.controller");

router.get("/", obtenerHorarios);

router.post("/", crearHorario);

router.put("/:id", actualizarHorario);

router.delete("/:id", eliminarHorario);

module.exports = router;