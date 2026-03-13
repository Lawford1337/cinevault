const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: { type: Number, required: true },
  genre: [{ type: String }],
  director: { type: String },
  synopsis: { type: String },
  poster: { type: String }, 
  rating: { type: Number, default: 0, min: 0, max: 10 },
  duration: { type: Number }, 
  language: { type: String, default: 'English' },
  country: { type: String },
  cast: [{ type: String }],
  tags: [{ type: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Movie', movieSchema);
