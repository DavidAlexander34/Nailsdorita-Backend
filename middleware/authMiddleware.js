
const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {

    const encabezado = req.headers.authorization;

    if (!encabezado) {
        return res.status(401).json({
            mensaje: 'No se proporcionó un token'
        });
    }

    const token = encabezado.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            mensaje: 'Formato de token incorrecto'
        });
    }

    try {
        const verificado = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.usuario = verificado;

        next();

    } catch (error) {
        return res.status(403).json({
            mensaje: 'Token inválido o vencido'
        });
    }
};

module.exports = verificarToken;
