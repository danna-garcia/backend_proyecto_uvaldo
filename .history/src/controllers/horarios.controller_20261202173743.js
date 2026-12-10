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
