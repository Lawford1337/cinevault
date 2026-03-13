const express = require('express');
const router = express.Router();
const { pool } = require('../config/postgres');

router.get('/', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM users ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { username, avatar_color } = req.body;
  try {
    const result = await pool.query(
      'INSERT INTO users (username, avatar_color) VALUES ($1, $2) RETURNING *',
      [username, avatar_color || '#e63946']
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    if (err.code === '23505') {
      res.status(400).json({ error: 'Username already exists' });
    } else {
      res.status(400).json({ error: err.message });
    }
  }
});

module.exports = router;
