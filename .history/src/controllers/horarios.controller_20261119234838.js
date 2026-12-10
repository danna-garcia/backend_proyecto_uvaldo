const conexion = require("../config/db");

const obtenerHorarios = (req, res) => {

    conexion.query(
        "SELECT * FROM horarios",
        (error, resultados) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json(resultados);
        }
    );
};

const crearHorario = (req, res) => {

    const {
        materia,
        dia,
        hora
    } = req.body;

    conexion.query(
        `INSERT INTO horarios
        (materia,dia,hora)
        VALUES(?,?,?)`,
        [materia, dia, hora],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.status(201).json({
                mensaje: "Horario agregado"
            });
        }
    );
};

const actualizarHorario = (req, res) => {

    const { id } = req.params;

    const {
        materia,
        dia,
        hora
    } = req.body;

    conexion.query(
        `UPDATE horarios
        SET materia=?, dia=?, hora=?
        WHERE id=?`,
        [materia, dia, hora, id],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Horario actualizado"
            });
        }
    );
};

const eliminarHorario = (req, res) => {

    const { id } = req.params;

    conexion.query(
        "DELETE FROM horarios WHERE id=?",
        [id],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Horario eliminado"
            });
        }
    );
};

module.exports = {
    obtenerHorarios,
    crearHorario,
    actualizarHorario,
    eliminarHorario
};