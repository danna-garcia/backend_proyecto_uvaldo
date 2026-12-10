const conexion = require("../config/db");

const obtenerProfesores = (req, res) => {

  conexion.query(

    `
    SELECT
      id,
      nombre,
      apellido
    FROM usuarios
    WHERE rol='profesor'
    `,

    (error, resultados) => {

      if (error) {
        return res.status(500).json(error);
      }

      res.json(resultados);

    }

  );

};

module.exports = {
  obtenerProfesores
};