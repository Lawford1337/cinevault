import React, { useState, useEffect } from 'react';
import { getMovies, deleteMovie } from '../api';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import { useApp } from '../context/AppContext';
import './Home.css';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const { showToast } = useApp();

  const GENRES = ['Action', 'Adventure', 'Biography', 'Comedy', 'Crime', 'Drama', 'Fantasy', 'History', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller', 'Western'];

  useEffect(() => {
    loadMovies();
  }, [search, genreFilter]);

  const loadMovies = async () => {
    setLoading(true);
    try {
      const params = {};
      if (search) params.search = search;
      if (genreFilter) params.genre = genreFilter;
      const res = await getMovies(params);
      setMovies(res.data);
    } catch (err) {
      showToast('Failed to load movies');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteMovie(id);
      setSelected(null);
      await loadMovies();
      showToast('Film removed from vault');
    } catch (err) {
      showToast('Failed to delete');
    }
  };

  return (
    <div className="home">
      <div className="home-hero">
        <div className="hero-text">
          <div className="hero-label">◈ Your Cinema Universe</div>
          <h1 className="hero-title">The Vault</h1>
          <p className="hero-sub">{movies.length} films archived</p>
        </div>
        <div className="hero-grain" />
      </div>

      <div className="home-controls">
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            className="search-input"
            placeholder="Search films..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="genre-filters">
          <button
            className={`filter-btn ${genreFilter === '' ? 'active' : ''}`}
            onClick={() => setGenreFilter('')}
          >All</button>
          {GENRES.map(g => (
            <button
              key={g}
              className={`filter-btn ${genreFilter === g ? 'active' : ''}`}
              onClick={() => setGenreFilter(g === genreFilter ? '' : g)}
            >{g}</button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="movies-grid">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="skeleton" style={{ height: 320, animationDelay: `${i * 0.05}s` }} />
          ))}
        </div>
      ) : movies.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">◈</div>
          <h3>The vault is empty</h3>
          <p>No films match your search.</p>
        </div>
      ) : (
        <div className="movies-grid">
          {movies.map((m, i) => (
            <div key={m._id} style={{ animationDelay: `${i * 0.04}s` }}>
              <MovieCard movie={m} onClick={setSelected} />
            </div>
          ))}
        </div>
      )}

      {selected && (
        <MovieModal
          movie={selected}
          onClose={() => setSelected(null)}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default Home;
