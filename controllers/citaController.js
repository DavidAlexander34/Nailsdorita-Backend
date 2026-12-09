
const Cita = require('../models/citaModel');

// GET: consultar citas
exports.listarCitas = (req, res) => {
    const usuarioId = req.usuario.id;

    Cita.obtenerCitas(usuarioId, (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar las citas'
            });
        }

        res.json(resultados);
    });
};

// POST: registrar cita
exports.registrarCita = (req, res) => {
    const { servicio_id, fecha } = req.body;

    if (!servicio_id || !fecha || isNaN(Date.parse(fecha))) {
        return res.status(400).json({
            mensaje: 'Debes seleccionar un servicio y una fecha válida'
        });
    }

    const datos = {
        usuario_id: req.usuario.id,
        servicio_id,
        fecha
    };

    Cita.crearCita(datos, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'No se pudo registrar la cita'
            });
        }

        res.status(201).json({
            mensaje: 'Cita registrada correctamente',
            id: resultado.insertId
        });
    });
};

// PUT: actualizar cita completa
exports.editarCita = (req, res) => {
    const { servicio_id, fecha, estado } = req.body;
    const id = req.params.id;

    if (!servicio_id || !fecha || !estado || isNaN(Date.parse(fecha))) {
        return res.status(400).json({
            mensaje: 'Debes enviar todos los datos de la cita'
        });
    }

    Cita.actualizarCita(
        id,
        req.usuario.id,
        { servicio_id, fecha, estado },
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al actualizar la cita'
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'Cita no encontrada'
                });
            }

            res.json({
                mensaje: 'Cita actualizada correctamente'
            });
        }
    );
};

// PATCH: modificar estado
exports.modificarEstado = (req, res) => {
    const { estado } = req.body;
    const estadosPermitidos = ['Pendiente', 'Confirmada', 'Cancelada'];

    if (!estadosPermitidos.includes(estado)) {
        return res.status(400).json({
            mensaje: 'Estado de cita no válido'
        });
    }

    Cita.modificarEstado(
        req.params.id,
        req.usuario.id,
        estado,
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al modificar el estado'
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'Cita no encontrada'
                });
            }

            res.json({
                mensaje: 'Estado de cita actualizado'
            });
        }
    );
};

// DELETE: eliminar cita
exports.borrarCita = (req, res) => {
    Cita.eliminarCita(
        req.params.id,
        req.usuario.id,
        (error, resultado) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al eliminar la cita'
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: 'Cita no encontrada'
                });
            }

            res.json({
                mensaje: 'Cita eliminada correctamente'
            });
        }
    );
};
