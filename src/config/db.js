const mysql = require('mysql2');

const conexion = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

conexion.getConnection((error, connection) => {
  if (error) {
    console.error('Error de conexión:', error);
    return;
  }

  console.log('Base de datos conectada');

  connection.release();
});

module.exports = conexion;