const conexion = require('../config/db');

const obtenerGrupos = (req, res) => {

  const sql = `
    SELECT *
    FROM grupos
    ORDER BY id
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