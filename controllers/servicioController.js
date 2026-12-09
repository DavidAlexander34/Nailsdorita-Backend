
const Servicio = require('../models/servicioModel');

// GET: consultar servicios
exports.listarServicios = (req, res) => {
    Servicio.obtenerServicios((error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al consultar servicios'
            });
        }

        res.json(resultados);
    });
};

// POST: registrar servicio
exports.registrarServicio = (req, res) => {
    const { nombre, descripcion, precio } = req.body;

    if (!nombre || precio === undefined || Number(precio) <= 0 || !Number.isFinite(Number(precio))) {
        return res.status(400).json({
            mensaje: 'Nombre y precio válido son obligatorios'
        });
    }

    const datos = { nombre, descripcion, precio };

    Servicio.crearServicio(datos, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al registrar servicio'
            });
        }

        res.status(201).json({
            mensaje: 'Servicio registrado correctamente',
            id: resultado.insertId
        });
    });
};

// PUT: actualizar servicio completo
exports.editarServicio = (req, res) => {
    const { nombre, descripcion, precio } = req.body;
    const id = req.params.id;

    if (!nombre || precio === undefined || !Number.isFinite(Number(precio)) || Number(precio) <= 0) {
        return res.status(400).json({
            mensaje: 'Debes enviar nombre y precio válido'
        });
    }

    Servicio.actualizarServicio(id, {
        nombre,
        descripcion,
        precio
    }, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al actualizar servicio'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado'
            });
        }

        res.json({
            mensaje: 'Servicio actualizado correctamente'
        });
    });
};

// PATCH: actualizar solamente el precio
exports.modificarPrecio = (req, res) => {
    const id = req.params.id;
    const { precio } = req.body;

    if (precio === undefined || !Number.isFinite(Number(precio)) || Number(precio) <= 0) {
        return res.status(400).json({
            mensaje: 'Debes enviar un precio válido'
        });
    }

    Servicio.actualizarPrecio(id, precio, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al modificar precio'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado'
            });
        }

        res.json({
            mensaje: 'Precio actualizado correctamente'
        });
    });
};

// DELETE: eliminar servicio
exports.borrarServicio = (req, res) => {
    const id = req.params.id;

    Servicio.eliminarServicio(id, (error, resultado) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al eliminar servicio'
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Servicio no encontrado'
            });
        }

        res.json({
            mensaje: 'Servicio eliminado correctamente'
        });
    });
};
