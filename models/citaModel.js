
const conexion = require('../config/database');

// Consultar citas de un usuario
const obtenerCitas = (usuarioId, callback) => {
    const sql = `
        SELECT citas.*, servicios.nombre AS servicio
        FROM citas
        INNER JOIN servicios
        ON citas.servicio_id = servicios.id
        WHERE citas.usuario_id = ?
    `;

    conexion.query(sql, [usuarioId], callback);
};

// Registrar una cita
const crearCita = (datos, callback) => {
    const sql = `
        INSERT INTO citas (usuario_id, servicio_id, fecha)
        VALUES (?, ?, ?)
    `;

    conexion.query(
        sql,
        [datos.usuario_id, datos.servicio_id, datos.fecha],
        callback
    );
};

// Actualizar una cita completa
const actualizarCita = (id, usuarioId, datos, callback) => {
    const sql = `
        UPDATE citas
        SET servicio_id = ?, fecha = ?, estado = ?
        WHERE id = ? AND usuario_id = ?
    `;

    conexion.query(
        sql,
        [datos.servicio_id, datos.fecha, datos.estado, id, usuarioId],
        callback
    );
};

// Modificar estado de una cita
const modificarEstado = (id, usuarioId, estado, callback) => {
    const sql = `
        UPDATE citas
        SET estado = ?
        WHERE id = ? AND usuario_id = ?
    `;

    conexion.query(
        sql,
        [estado, id, usuarioId],
        callback
    );
};

// Eliminar una cita
const eliminarCita = (id, usuarioId, callback) => {
    conexion.query(
        'DELETE FROM citas WHERE id = ? AND usuario_id = ?',
        [id, usuarioId],
        callback
    );
};

module.exports = {
    obtenerCitas,
    crearCita,
    actualizarCita,
    modificarEstado,
    eliminarCita
};
