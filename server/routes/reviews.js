const express = require('express');
const router = express.Router();
const { pool } = require('../config/postgres');

router.get('/movie/:movieId', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT r.*, u.username, u.avatar_color
       FROM reviews r
       JOIN users u ON r.user_id = u.id
       WHERE r.movie_id = $1
       ORDER BY r.created_at DESC`,
      [req.params.movieId]
    );
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', async (req, res) => {
  const { movie_id, user_id, rating, text } = req.body;
  try {
    const result = await pool.query(
      `INSERT INTO reviews (movie_id, user_id, rating, text)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [movie_id, user_id, rating, text]
    );

    const user = await pool.query('SELECT username, avatar_color FROM users WHERE id = $1', [user_id]);
    res.status(201).json({ ...result.rows[0], ...user.rows[0] });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM reviews WHERE id = $1', [req.params.id]);
    res.json({ message: 'Review deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/rating/:movieId', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT AVG(rating)::numeric(3,1) as avg_rating, COUNT(*) as count FROM reviews WHERE movie_id = $1',
      [req.params.movieId]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
