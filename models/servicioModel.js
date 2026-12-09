
const conexion = require('../config/database');

// Consultar todos los servicios
const obtenerServicios = (callback) => {
    conexion.query('SELECT * FROM servicios', callback);
};

// Registrar un servicio
const crearServicio = (datos, callback) => {
    const sql = 'INSERT INTO servicios (nombre, descripcion, precio) VALUES (?, ?, ?)';

    conexion.query(
        sql,
        [datos.nombre, datos.descripcion, datos.precio],
        callback
    );
};

// Buscar un servicio por ID
const buscarServicio = (id, callback) => {
    conexion.query(
        'SELECT * FROM servicios WHERE id = ?',
        [id],
        callback
    );
};

// Actualizar un servicio completo
const actualizarServicio = (id, datos, callback) => {
    const sql = 'UPDATE servicios SET nombre = ?, descripcion = ?, precio = ? WHERE id = ?';

    conexion.query(
        sql,
        [datos.nombre, datos.descripcion, datos.precio, id],
        callback
    );
};

// Actualizar parcialmente
const actualizarPrecio = (id, precio, callback) => {
    conexion.query(
        'UPDATE servicios SET precio = ? WHERE id = ?',
        [precio, id],
        callback
    );
};

// Eliminar un servicio
const eliminarServicio = (id, callback) => {
    conexion.query(
        'DELETE FROM servicios WHERE id = ?',
        [id],
        callback
    );
};

module.exports = {
    obtenerServicios,
    crearServicio,
    buscarServicio,
    actualizarServicio,
    actualizarPrecio,
    eliminarServicio
};
