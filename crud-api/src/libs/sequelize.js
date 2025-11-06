// src/libs/sequelize.js

const { Sequelize } = require('sequelize');
require('dotenv').config();

const setupModels = require('../db/models');

// Configuración desde .env
const sequelize = new Sequelize(
  process.env.DB_NAME,       // Nombre de la base de datos
  process.env.DB_USER,       // Usuario
  process.env.DB_PASSWORD,   // Contraseña
  {
    host: process.env.DB_HOST, // Host (usa 127.0.0.1 en vez de localhost si hay problemas)
    port: process.env.DB_PORT, // Puerto (3306 por defecto)
    dialect: 'mysql',
    logging: false,            // Opcional: desactiva logs SQL en consola
  }
);

// Primero se cargan los modelos
setupModels(sequelize);

// Luego se sincroniza la base de datos
sequelize.sync()
  .then(() => {
    console.log('✅ Conexión con la base de datos establecida y modelos sincronizados');
  })
  .catch((err) => {
    console.error('❌ Error al conectar con la base de datos:', err);
  });

module.exports = sequelize;