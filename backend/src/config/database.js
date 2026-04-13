const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'danielle',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'danielle_crm',
  password: process.env.DB_PASSWORD || 'danielle123',
  port: process.env.DB_PORT || 5432,
});

pool.on('connect', () => {
  console.log('📦 Conectado ao banco de dados PostgreSQL (AMARO Modus)');
});

pool.on('error', (err) => {
  console.error('❌ Erro inesperado no cliente PostgreSQL', err);
  process.exit(-1);
});

module.exports = pool;
