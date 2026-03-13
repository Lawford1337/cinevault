require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectMongo = require('./config/mongo');
const { connectPG } = require('./config/postgres');
const Movie = require('./models/Movie');
const seedMovies = require('./data/seedMovies');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

// Connect databases
connectMongo();
connectPG();

// Routes
app.use('/api/movies', require('./routes/movies'));
app.use('/api/reviews', require('./routes/reviews'));
app.use('/api/users', require('./routes/users'));

// Seed movies if empty
app.get('/api/seed', async (req, res) => {
  try {
    const count = await Movie.countDocuments();
    if (count === 0) {
      await Movie.insertMany(seedMovies);
      res.json({ message: `Seeded ${seedMovies.length} movies` });
    } else {
      res.json({ message: `Already have ${count} movies` });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🎬 CineVault server running on http://localhost:${PORT}`);
});
