const conexion = require('../config/db');
const bcrypt = require('bcryptjs');

const registro = async (req, res) => {

    const {
        nombre,
        apellido,
        correo,
        password
    } = req.body;

    const hash = await bcrypt.hash(password, 10);

    const sql = `
    INSERT INTO usuarios
    (nombre,apellido,correo,password)
    VALUES (?,?,?,?)
    `;

    conexion.query(
        sql,
        [nombre, apellido, correo, hash],
        (error, resultado) => {

            if (error) {
                return res.status(500).json(error);
            }

            res.status(201).json({
                mensaje: 'Usuario registrado'
            });

        }
    );
};

module.exports = {
    registro,
    login
};