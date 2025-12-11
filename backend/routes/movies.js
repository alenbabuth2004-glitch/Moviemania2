const express = require('express');
const { body, param, validationResult } = require('express-validator');
const axios = require('axios');
const pool = require('../db');

const router = express.Router();

const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  return next();
};

router.get('/', async (_req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM movies ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    console.error('Error fetching movies', err);
    res.status(500).json({ error: 'Failed to fetch movies' });
  }
});

router.get(
  '/:id',
  [param('id').isInt({ gt: 0 }).toInt()],
  handleValidation,
  async (req, res) => {
    try {
      const [rows] = await pool.query('SELECT * FROM movies WHERE id = ?', [req.params.id]);
      if (rows.length === 0) {
        return res.status(404).json({ error: 'Movie not found' });
      }
      return res.json(rows[0]);
    } catch (err) {
      console.error('Error fetching movie', err);
      return res.status(500).json({ error: 'Failed to fetch movie' });
    }
  }
);

router.post(
  '/',
  [
    body('title').trim().isLength({ min: 1 }).escape(),
    body('genre').trim().isLength({ min: 1 }).escape(),
    body('description').trim().isLength({ min: 1 }).escape(),
    body('poster_url').trim().isURL(),
    body('rating').isFloat({ min: 0, max: 10 }).toFloat(),
  ],
  handleValidation,
  async (req, res) => {
    const { title, genre, description, poster_url, rating } = req.body;
    try {
      const [result] = await pool.query(
        'INSERT INTO movies (title, genre, description, poster_url, rating) VALUES (?, ?, ?, ?, ?)',
        [title, genre, description, poster_url, rating]
      );
      res.status(201).json({ id: result.insertId, title, genre, description, poster_url, rating });
    } catch (err) {
      console.error('Error adding movie', err);
      res.status(500).json({ error: 'Failed to add movie' });
    }
  }
);

router.put(
  '/:id',
  [
    param('id').isInt({ gt: 0 }).toInt(),
    body('title').optional().trim().isLength({ min: 1 }).escape(),
    body('genre').optional().trim().isLength({ min: 1 }).escape(),
    body('description').optional().trim().isLength({ min: 1 }).escape(),
    body('poster_url').optional().trim().isURL(),
    body('rating').optional().isFloat({ min: 0, max: 10 }).toFloat(),
  ],
  handleValidation,
  async (req, res) => {
    const { title, genre, description, poster_url, rating } = req.body;
    const fields = [];
    const values = [];

    if (title !== undefined) {
      fields.push('title = ?');
      values.push(title);
    }
    if (genre !== undefined) {
      fields.push('genre = ?');
      values.push(genre);
    }
    if (description !== undefined) {
      fields.push('description = ?');
      values.push(description);
    }
    if (poster_url !== undefined) {
      fields.push('poster_url = ?');
      values.push(poster_url);
    }
    if (rating !== undefined) {
      fields.push('rating = ?');
      values.push(rating);
    }

    if (fields.length === 0) {
      return res.status(400).json({ error: 'No fields provided to update' });
    }

    values.push(req.params.id);

    try {
      const [result] = await pool.query(`UPDATE movies SET ${fields.join(', ')} WHERE id = ?`, values);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Movie not found' });
      }
      return res.json({ id: Number(req.params.id), ...req.body });
    } catch (err) {
      console.error('Error updating movie', err);
      return res.status(500).json({ error: 'Failed to update movie' });
    }
  }
);

router.delete(
  '/:id',
  [param('id').isInt({ gt: 0 }).toInt()],
  handleValidation,
  async (req, res) => {
    try {
      const [result] = await pool.query('DELETE FROM movies WHERE id = ?', [req.params.id]);
      if (result.affectedRows === 0) {
        return res.status(404).json({ error: 'Movie not found' });
      }
      return res.json({ message: 'Movie deleted' });
    } catch (err) {
      console.error('Error deleting movie', err);
      return res.status(500).json({ error: 'Failed to delete movie' });
    }
  }
);

router.get('/enrich/search', async (req, res) => {
  const query = (req.query.q || '').trim();
  if (!query) {
    return res.status(400).json({ error: 'Query is required' });
  }
  try {
    const { data } = await axios.get('https://api.tvmaze.com/search/shows', {
      params: { q: query },
    });
    const mapped = data.slice(0, 5).map((item) => ({
      title: item.show.name,
      genre: (item.show.genres || []).join(', '),
      description: item.show.summary ? item.show.summary.replace(/<[^>]+>/g, '') : 'No description',
      poster_url: item.show.image ? item.show.image.medium : '',
      rating: item.show.rating && item.show.rating.average ? item.show.rating.average : null,
    }));
    return res.json(mapped);
  } catch (err) {
    console.error('Error fetching external data', err);
    return res.status(500).json({ error: 'Failed to fetch external data' });
  }
});

module.exports = router;

