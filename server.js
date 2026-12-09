const express = require('express');
const cors = require('cors');
require('dotenv').config();

const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const conexion = require('./config/database');
const servicioRoutes = require('./routes/servicioRoutes');
const usuarioRoutes = require('./routes/usuarioRoutes');
const citaRoutes = require('./routes/citaRoutes');

const app = express();

app.use(cors());
app.use(express.json());

// Configuración de Swagger
const opcionesSwagger = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Nailsdorita',
      version: '1.0.0',
      description: 'Documentación del backend de Nailsdorita'
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Servidor local'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./routes/*.js']
};

const swaggerDocument = swaggerJsdoc(opcionesSwagger);

app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Rutas del proyecto
app.use('/api/servicios', servicioRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/citas', citaRoutes);

// Ruta principal
app.get('/', (req, res) => {
  res.json({ mensaje: 'Bienvenido a la API de Nailsdorita' });
});

// Probar conexión con MySQL
app.get('/conexion', (req, res) => {
  conexion.query('SELECT 1', (error, resultado) => {
    if (error) {
      return res.status(500).json({
        mensaje: 'Error en la base de datos'
      });
    }

    res.json({
      mensaje: 'Nailsdorita conectada correctamente a MySQL'
    });
  });
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
