const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/materias', require('./routes/materias.routes'));
app.use('/api/horarios', require('./routes/horarios.routes'));
app.use('/api/grupos',require('./routes/grupos.routes'));
app.use('/api/usuarios',require('./routes/usuarios.routes'));

module.exports = app;