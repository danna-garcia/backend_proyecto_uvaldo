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
    ORDER BY g.id
  `;

  conexion.query(sql, (error, resultados) => {

    if (error) {
      console.error(error);
      return res.status(500).json(error);
    }

    console.log('TOTAL GRUPOS:', resultados.length);

    res.json({
      total: resultados.length,
      grupos: resultados
    });

  });

};

module.exports = {
  obtenerGrupos
};