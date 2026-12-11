const conexion = require('../config/db');

const obtenerGrupos = (req, res) => {

  const sql = `
    SELECT
      g.id,
      g.semestre,
      g.grupo,
      e.nombre AS especialidad
    FROM grupos g
    LEFT JOIN especialidades e
      ON g.especialidad_id = e.id
    ORDER BY g.semestre, g.grupo
  `;

  conexion.query(sql, (error, resultados) => {

    if (error) {
      return res.status(500).json(error);
    }

    res.json(resultados);

  });

};

module.exports = {
  obtenerGrupos
};