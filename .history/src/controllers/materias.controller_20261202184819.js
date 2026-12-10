const conexion = require("../config/db");

const obtenerMaterias = (req, res) => {

  const sql = `
    SELECT
      m.*,
      g.semestre,
      g.grupo,
      e.nombre AS especialidad,
      u.nombre AS profesor_nombre,
      u.apellido AS profesor_apellido
    FROM materias m
    LEFT JOIN grupos g
      ON m.grupo_id = g.id
    LEFT JOIN especialidades e
      ON g.especialidad_id = e.id
    LEFT JOIN usuarios u
      ON m.profesor_id = u.id
  `;

  conexion.query(
    sql,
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
    descripcion,
    grupo_id,
    profesor_id
  } = req.body;

  conexion.query(

    `
    INSERT INTO materias
    (
      nombre,
      descripcion,
      grupo_id,
      profesor_id
    )
    VALUES (?,?,?,?)
    `,

    [
      nombre,
      descripcion,
      grupo_id,
      profesor_id
    ],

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
    descripcion,
    grupo_id,
    profesor_id
  } = req.body;

  conexion.query(

    `
    UPDATE materias
    SET
      nombre=?,
      descripcion=?,
      grupo_id=?,
      profesor_id=?
    WHERE id=?
    `,

    [
      nombre,
      descripcion,
      grupo_id,
      profesor_id,
      id
    ],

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