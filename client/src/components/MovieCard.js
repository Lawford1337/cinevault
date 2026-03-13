import React from 'react';
import './MovieCard.css';

const MovieCard = ({ movie, onClick }) => {
  const posterColors = [
    'linear-gradient(135deg, #1a1a2e, #16213e)',
    'linear-gradient(135deg, #2d1b00, #1a0f00)',
    'linear-gradient(135deg, #0a0a1a, #1a0a2e)',
    'linear-gradient(135deg, #0d1f0d, #0a1a10)',
    'linear-gradient(135deg, #1a0a0a, #2d0a0a)',
  ];

  const posterBg = movie.poster?.startsWith('#')
    ? `linear-gradient(135deg, ${movie.poster}, ${movie.poster}88)`
    : posterColors[movie.title.length % posterColors.length];

  return (
    <div className="movie-card" onClick={() => onClick(movie)}>
      <div className="movie-poster" style={{ background: posterBg }}>
        <div className="poster-title">{movie.title}</div>
        <div className="poster-year">{movie.year}</div>
        <div className="poster-overlay" />
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta">
          <span className="movie-year">{movie.year}</span>
          <span className="meta-dot">·</span>
          <span className="movie-duration">{movie.duration}m</span>
          {movie.rating > 0 && (
            <>
              <span className="meta-dot">·</span>
              <span className="movie-rating">
                <span className="rating-star">★</span> {movie.rating.toFixed(1)}
              </span>
            </>
          )}
        </div>
        <div className="movie-genres">
          {movie.genre?.slice(0, 2).map(g => (
            <span key={g} className="genre-tag">{g}</span>
          ))}
        </div>
        <p className="movie-synopsis">{movie.synopsis}</p>
      </div>
    </div>
  );
};

export default MovieCard;
