
const express = require('express');
const router = express.Router();

const citaController = require('../controllers/citaController');
const verificarToken = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Citas
 *   description: Administración de citas de Nailsdorita
 */

/**
 * @swagger
 * /api/citas:
 *   get:
 *     summary: Consultar todas las citas
 *     tags: [Citas]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de citas
 *       401:
 *         description: No autorizado
 */
router.use(verificarToken);

router.get('/', citaController.listarCitas);

/**
 * @swagger
 * /api/citas:
 *   post:
 *     summary: Registrar una cita
 *     tags: [Citas]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               servicio_id:
 *                 type: integer
 *                 example: 1
 *               fecha:
 *                 type: string
 *                 example: "2026-12-10 10:00:00"
 *     responses:
 *       201:
 *         description: Cita registrada
 *       401:
 *         description: No autorizado
 */
router.post('/', citaController.registrarCita);

/**
 * @swagger
 * /api/citas/{id}:
 *   put:
 *     summary: Actualizar una cita completa
 *     tags: [Citas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cita actualizada
 *       401:
 *         description: No autorizado
 */
router.put('/:id', citaController.editarCita);

/**
 * @swagger
 * /api/citas/{id}:
 *   patch:
 *     summary: Modificar el estado de una cita
 *     tags: [Citas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Estado modificado
 *       401:
 *         description: No autorizado
 */
router.patch('/:id', citaController.modificarEstado);

/**
 * @swagger
 * /api/citas/{id}:
 *   delete:
 *     summary: Eliminar una cita
 *     tags: [Citas]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Cita eliminada
 *       401:
 *         description: No autorizado
 */
router.delete('/:id', citaController.borrarCita);

module.exports = router;
