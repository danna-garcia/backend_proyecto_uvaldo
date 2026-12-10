const conexion = require("../config/db");
const bcrypt = require("bcryptjs");

const registro = async (req, res) => {

  try {

    const {
      nombre,
      apellido,
      correo,
      password,
      rol,
      grupo_id
    } = req.body;

    const hash = await bcrypt.hash(password, 10);

    const sql = `
      INSERT INTO usuarios
      (
        nombre,
        apellido,
        correo,
        password,
        rol,
        grupo_id
      )
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    conexion.query(
      sql,
      [
        nombre,
        apellido,
        correo,
        hash,
        rol,
        rol === 'alumno' ? grupo_id : null
      ],
      (error) => {

        if (error) {
          return res.status(500).json({
            mensaje: "Error al registrar usuario",
            error
          });
        }

        res.status(201).json({
          mensaje: "Usuario registrado correctamente"
        });

      }
    );

  } catch (error) {

    res.status(500).json({
      mensaje: "Error al registrar usuario",
      error
    });

  }

};

const login = (req, res) => {

  const { correo, password } = req.body;

  conexion.query(
    "SELECT * FROM usuarios WHERE correo = ?",
    [correo],
    async (error, resultados) => {

      if (error) {
        return res.status(500).json({
          mensaje: "Error del servidor"
        });
      }

      if (resultados.length === 0) {
        return res.status(401).json({
          mensaje: "Usuario no registrado"
        });
      }

      const usuario = resultados[0];

      const passwordCorrecta = await bcrypt.compare(
        password,
        usuario.password
      );

      if (!passwordCorrecta) {
        return res.status(401).json({
          mensaje: "Contraseña incorrecta"
        });
      }

      res.status(200).json({
        mensaje: "Login exitoso",
        usuario: {
          id: usuario.id,
          nombre: usuario.nombre,
          apellido: usuario.apellido,
          correo: usuario.correo,
          rol: usuario.rol,
          grupo_id: usuario.grupo_id
        }
      });

    }
  );

};

module.exports = {
  registro,
  login
};