const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'tourism_guide',
  password: process.env.DB_PASSWORD || 'kmc@07',
  port: Number(process.env.DB_PORT) || 5432,
});

pool.on('error', (err) => {
  console.error('Unexpected PostgreSQL client error:', err.message);
});

async function initDatabase() {
  try {
    await pool.query('SELECT 1');
    console.log('Connected to PostgreSQL');

    await pool.query(`
      CREATE TABLE IF NOT EXISTS places (
        id SERIAL PRIMARY KEY,
        slug VARCHAR(255) UNIQUE,
        name VARCHAR(255),
        description TEXT,
        location VARCHAR(255),
        qr_code VARCHAR(255)
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS timeline_events (
        id SERIAL PRIMARY KEY,
        place_id INT REFERENCES places(id) ON DELETE CASCADE,
        year VARCHAR(50),
        title VARCHAR(255),
        description TEXT,
        image_url TEXT,
        audio_url TEXT,
        event_order INT,
        tamil_text TEXT,
        french_text TEXT,
        russian_text TEXT
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS translations (
        id SERIAL PRIMARY KEY,
        place_id INT REFERENCES places(id) ON DELETE CASCADE,
        language VARCHAR(100),
        translated_text TEXT,
        audio_url TEXT
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS media (
        id SERIAL PRIMARY KEY,
        place_id INT REFERENCES places(id) ON DELETE CASCADE,
        media_type VARCHAR(50),
        media_url TEXT,
        caption TEXT
      );
    `);
  } catch (err) {
    console.error('PostgreSQL connection/setup error:', err.message);
    throw err;
  }
}

module.exports = {
  pool,
  initDatabase,
};
