const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.PG_HOST || 'localhost',
  port: process.env.PG_PORT || 5432,
  database: process.env.PG_DATABASE || 'cinevault',
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD || 'password',
});

const connectPG = async () => {
  try {
    const client = await pool.connect();
    console.log(' PostgreSQL connected');

    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        username VARCHAR(50) UNIQUE NOT NULL,
        avatar_color VARCHAR(7) DEFAULT '#e63946',
        created_at TIMESTAMP DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS reviews (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        movie_id VARCHAR(100) NOT NULL,
        user_id UUID REFERENCES users(id) ON DELETE CASCADE,
        rating INTEGER CHECK (rating >= 1 AND rating <= 10),
        text TEXT,
        created_at TIMESTAMP DEFAULT NOW()
      );
    `);

    await client.query(`
      INSERT INTO users (username, avatar_color) VALUES
        ('cinephile_max', '#e63946'),
        ('film_noir', '#457b9d'),
        ('reel_critic', '#f4a261')
      ON CONFLICT (username) DO NOTHING;
    `);

    client.release();
    console.log('PostgreSQL tables ready');
  } catch (err) {
    console.error('PostgreSQL error:', err.message);
  }
};

module.exports = { pool, connectPG };
