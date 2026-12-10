const conexion = require("../config/db");
const bcrypt = require("bcryptjs");

const registro = async (req, res) => {

    try {

        const {
            nombre,
            apellido,
            correo,
            password
        } = req.body;

        const hash = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO usuarios
            (nombre, apellido, correo, password)
            VALUES (?, ?, ?, ?)
        `;

        conexion.query(
            sql,
            [nombre, apellido, correo, hash],
            (error, resultado) => {

                if (error) {
                    return res.status(500).json(error);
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

    const {
        correo,
        password
    } = req.body;

    conexion.query(
        "SELECT * FROM usuarios WHERE correo = ?",
        [correo],
        async (error, resultados) => {

            if (error) {
                return res.status(500).json(error);
            }

            if (resultados.length === 0) {
                return res.status(404).json({
                    mensaje: "Usuario no encontrado"
                });
            }

            const usuario = resultados[0];

            const valido = await bcrypt.compare(
                password,
                usuario.password
            );

            if (!valido) {
                return res.status(401).json({
                    mensaje: "Contraseña incorrecta"
                });
            }

            res.json({
                mensaje: "Login exitoso",
                usuario
            });

        }
    );

};

module.exports = {
    registro,
    login
};