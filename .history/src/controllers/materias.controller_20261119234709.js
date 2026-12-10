const conexion = require("../config/db");

const obtenerMaterias = (req, res) => {

    conexion.query(
        "SELECT * FROM materias",
        (error, resultados) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json(resultados);
        }
    );
};

const crearMateria = (req, res) => {

    const {
        nombre,
        descripcion
    } = req.body;

    conexion.query(
        "INSERT INTO materias(nombre,descripcion) VALUES(?,?)",
        [nombre, descripcion],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.status(201).json({
                mensaje: "Materia creada"
            });
        }
    );
};

const actualizarMateria = (req, res) => {

    const { id } = req.params;

    const {
        nombre,
        descripcion
    } = req.body;

    conexion.query(
        `UPDATE materias
        SET nombre=?, descripcion=?
        WHERE id=?`,
        [nombre, descripcion, id],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Materia actualizada"
            });
        }
    );
};

const eliminarMateria = (req, res) => {

    const { id } = req.params;

    conexion.query(
        "DELETE FROM materias WHERE id=?",
        [id],
        (error) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.json({
                mensaje: "Materia eliminada"
            });
        }
    );
};

module.exports = {
    obtenerMaterias,
    crearMateria,
    actualizarMateria,
    eliminarMateria
};