const mysql = require('mysql2');

const conexion = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'nailsdorita'
});

conexion.connect((error) => {
    if (error) {
        console.error('Error al conoctar con MySQL: ', error);
    } else {
        console.log('Conectado a MySQL correctamente');
    }
});

module.exports = conexion;