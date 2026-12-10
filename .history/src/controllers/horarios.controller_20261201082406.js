const conexion = require("../config/db");

const obtenerHorarios = (req, res) => {

  const sql = `
    SELECT
      h.*,
      g.semestre,
      g.grupo,
      e.nombre AS especialidad
    FROM horarios h
    LEFT JOIN grupos g
      ON h.grupo_id = g.id
    LEFT JOIN especialidades e
      ON g.especialidad_id = e.id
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

const crearHorario = (req, res) => {

  const {
    materia,
    dia,
    hora,
    grupo_id
  } = req.body;

  conexion.query(
    `
    INSERT INTO horarios
    (
      materia,
      dia,
      hora,
      grupo_id
    )
    VALUES (?,?,?,?)
    `,
    [
      materia,
      dia,
      hora,
      grupo_id
    ],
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


  const {
    materia,
    dia,
    hora,
    grupo_id
  } = req.body;

  conexion.query(
    `
    INSERT INTO horarios
    (
      materia,
      dia,
      hora,
      grupo_id
    )
    VALUES (?,?,?,?)
    `,
    [
      materia,
      dia,
      hora,
      grupo_id
    ],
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
    hora,
    grupo_id
  } = req.body;

  conexion.query(
    `
    UPDATE horarios
    SET
      materia=?,
      dia=?,
      hora=?,
      grupo_id=?
    WHERE id=?
    `,
    [
      materia,
      dia,
      hora,
      grupo_id,
      id
    ],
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