
const Usuario = require('../models/usuarioModel');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// Registrar usuario
exports.registrar = async (req, res) => {
    try {
        const { nombre, correo, password } = req.body;

        if (!nombre || !correo || !password || password.length < 6) {
            return res.status(400).json({
                mensaje: 'Completa los datos y utiliza una contraseña de mínimo 6 caracteres'
            });
        }

        Usuario.buscarPorCorreo(correo, async (error, resultados) => {
            if (error) {
                return res.status(500).json({
                    mensaje: 'Error al consultar usuario'
                });
            }

            if (resultados.length > 0) {
                return res.status(400).json({
                    mensaje: 'Este correo ya está registrado'
                });
            }

            const passwordEncriptada = await bcrypt.hash(password, 10);

            Usuario.registrarUsuario({
                nombre,
                correo,
                password: passwordEncriptada
            }, (error, resultado) => {
                if (error) {
                    return res.status(500).json({
                        mensaje: 'Error al registrar usuario'
                    });
                }

                res.status(201).json({
                    mensaje: 'Usuario registrado correctamente',
                    id: resultado.insertId
                });
            });
        });

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error interno del servidor'
        });
    }
};

// Iniciar sesión
exports.login = (req, res) => {
    const { correo, password } = req.body;

    if (!correo || !password) {
        return res.status(400).json({
            mensaje: 'Correo y contraseña son obligatorios'
        });
    }

    Usuario.buscarPorCorreo(correo, async (error, resultados) => {
        if (error) {
            return res.status(500).json({
                mensaje: 'Error al iniciar sesión'
            });
        }

        if (resultados.length === 0) {
            return res.status(401).json({
                mensaje: 'Credenciales incorrectas'
            });
        }

        const usuario = resultados[0];

        const coincide = await bcrypt.compare(
            password,
            usuario.password
        );

        if (!coincide) {
            return res.status(401).json({
                mensaje: 'Credenciales incorrectas'
            });
        }

        const token = jwt.sign(
            { id: usuario.id, correo: usuario.correo },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
        );

        res.json({
            mensaje: 'Inicio de sesión exitoso',
            token,
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correo: usuario.correo
            }
        });
    });
};
