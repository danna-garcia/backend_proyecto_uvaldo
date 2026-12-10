const conexion = require("../config/db");

const obtenerHorarios = (req, res) => {

  const sql = `
    SELECT
      h.*,
      g.semestre,
      g.grupo,
      e.nombre AS especialidad,
      u.nombre AS profesor_nombre,
      u.apellido AS profesor_apellido
    FROM horarios h
    LEFT JOIN grupos g
      ON h.grupo_id = g.id
    LEFT JOIN especialidades e
      ON g.especialidad_id = e.id
    LEFT JOIN usuarios u
      ON h.profesor_id = u.id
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
    grupo_id,
    profesor_id
  } = req.body;

  conexion.query(

    `
    SELECT *
    FROM horarios
    WHERE grupo_id = ?
    AND dia = ?
    AND hora = ?
    `,

    [
      grupo_id,
      dia,
      hora
    ],

    (error, grupoExistente) => {

      if (error) {
        return res.status(500).json(error);
      }

      if (grupoExistente.length > 0) {

        return res.status(400).json({
          mensaje:
            'El grupo ya tiene una materia asignada en ese horario'
        });

      }

      conexion.query(

        `
        SELECT *
        FROM horarios
        WHERE profesor_id = ?
        AND dia = ?
        AND hora = ?
        `,

        [
          profesor_id,
          dia,
          hora
        ],

        (error, profesorExistente) => {

          if (error) {
            return res.status(500).json(error);
          }

          if (profesorExistente.length > 0) {

            return res.status(400).json({
              mensaje:
                'El profesor ya tiene una clase asignada en ese horario'
            });

          }

          conexion.query(

            `
            INSERT INTO horarios
            (
              materia,
              dia,
              hora,
              grupo_id,
              profesor_id
            )
            VALUES (?,?,?,?,?)
            `,

            [
              materia,
              dia,
              hora,
              grupo_id,
              profesor_id
            ],

            (error) => {

              if (error) {
                return res.status(500).json(error);
              }

              res.status(201).json({
                mensaje: 'Horario agregado'
              });

            }

          );

        }

      );

    }

  );

};

const actualizarHorario = (req, res) => {

  const { id } = req.params;

  const {
    materia,
    dia,
    hora,
    grupo_id,
    profesor_id
  } = req.body;

  conexion.query(

    `
    UPDATE horarios
    SET
      materia=?,
      dia=?,
      hora=?,
      grupo_id=?,
      profesor_id=?
    WHERE id=?
    `,

    [
      materia,
      dia,
      hora,
      grupo_id,
      profesor_id,
      id
    ],

    (error) => {

      if (error) {
        return res.status(500).json(error);
      }

      res.json({
        mensaje: 'Horario actualizado'
      });

    }

  );

};

const eliminarHorario = (req, res) => {

  const { id } = req.params;

  conexion.query(
    'DELETE FROM horarios WHERE id=?',
    [id],
    (error) => {

      if (error) {
        return res.status(500).json(error);
      }
A
      res.json({
        mensaje: 'Horario eliminado'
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