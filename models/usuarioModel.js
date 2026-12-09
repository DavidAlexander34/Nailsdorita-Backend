
const conexion = require('../config/database');

// Buscar usuario por correo
const buscarPorCorreo = (correo, callback) => {
    conexion.query(
        'SELECT * FROM usuarios WHERE correo = ?',
        [correo],
        callback
    );
};

// Registrar usuario
const registrarUsuario = (datos, callback) => {
    const sql = `
        INSERT INTO usuarios (nombre, correo, password)
        VALUES (?, ?, ?)
    `;

    conexion.query(
        sql,
        [datos.nombre, datos.correo, datos.password],
        callback
    );
};

module.exports = {
    buscarPorCorreo,
    registrarUsuario
};
