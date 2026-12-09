
const express = require('express');
const router = express.Router();

const servicioController = require('../controllers/servicioController');
const verificarToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Servicios
 *   description: Administración de los servicios de Nailsdorita
 */

/**
 * @swagger
 * /api/servicios:
 *   get:
 *     summary: Consultar todos los servicios
 *     tags: [Servicios]
 *     responses:
 *       200:
 *         description: Lista de servicios
 */
router.get('/', servicioController.listarServicios);

/**
 * @swagger
 * /api/servicios:
 *   post:
 *     summary: Registrar un servicio
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Manicure tradicional
 *               precio:
 *                 type: number
 *                 example: 25000
 *     responses:
 *       201:
 *         description: Servicio registrado
 *       401:
 *         description: Token no válido o no enviado
 */
router.post('/', verificarToken, servicioController.registrarServicio);

/**
 * @swagger
 * /api/servicios/{id}:
 *   put:
 *     summary: Actualizar un servicio
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio
 *     responses:
 *       200:
 *         description: Servicio actualizado
 *       401:
 *         description: Token no válido o no enviado
 */
router.put('/:id', verificarToken, servicioController.editarServicio);

/**
 * @swagger
 * /api/servicios/{id}:
 *   patch:
 *     summary: Modificar el precio de un servicio
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               precio:
 *                 type: number
 *                 example: 30000
 *     responses:
 *       200:
 *         description: Precio modificado
 *       401:
 *         description: Token no válido o no enviado
 */
router.patch('/:id', verificarToken, servicioController.modificarPrecio);

/**
 * @swagger
 * /api/servicios/{id}:
 *   delete:
 *     summary: Eliminar un servicio
 *     tags: [Servicios]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID del servicio
 *     responses:
 *       200:
 *         description: Servicio eliminado
 *       401:
 *         description: Token no válido o no enviado
 */
router.delete('/:id', verificarToken, servicioController.borrarServicio);

module.exports = router;
