import React, { useState } from 'react';
import { createMovie } from '../api';
import { useApp } from '../context/AppContext';
import './AddMovieForm.css';

const GENRES = ['Action', 'Adventure', 'Animation', 'Biography', 'Comedy', 'Crime', 'Documentary', 'Drama', 'Fantasy', 'History', 'Horror', 'Music', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller', 'Western'];

const AddMovieForm = ({ onSuccess }) => {
  const { showToast } = useApp();
  const [form, setForm] = useState({
    title: '', year: new Date().getFullYear(), director: '',
    synopsis: '', duration: '', language: 'English', country: '',
    cast: '', tags: '', rating: '', poster: '#1a1a2e'
  });
  const [selectedGenres, setSelectedGenres] = useState([]);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const toggleGenre = (g) => {
    setSelectedGenres(prev =>
      prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]
    );
  };

  const handleSubmit = async () => {
    if (!form.title.trim()) return showToast('Title is required');
    if (selectedGenres.length === 0) return showToast('Select at least one genre');
    setLoading(true);
    try {
      await createMovie({
        ...form,
        year: Number(form.year),
        duration: Number(form.duration) || 120,
        rating: Number(form.rating) || 0,
        genre: selectedGenres,
        cast: form.cast.split(',').map(s => s.trim()).filter(Boolean),
        tags: form.tags.split(',').map(s => s.trim()).filter(Boolean),
      });
      showToast(`"${form.title}" added to the vault`);
      onSuccess();
    } catch (err) {
      showToast('Failed to add film');
    } finally {
      setLoading(false);
    }
  };

  const POSTER_COLORS = ['#1a1a2e', '#16213e', '#2d1b00', '#0a0a1a', '#1a0000', '#0d1f0d', '#1c1c1c', '#0f1729'];

  return (
    <div className="add-form-container fade-in">
      <div className="add-form-header">
        <h1>Add to the Vault</h1>
        <p>Expand the cinema universe</p>
      </div>

      <div className="add-form">
        <div className="form-grid">
          <div className="form-group span-2">
            <label>Film Title *</label>
            <input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Enter title..." />
          </div>

          <div className="form-group">
            <label>Year</label>
            <input type="number" value={form.year} onChange={e => set('year', e.target.value)} min="1880" max="2030" />
          </div>

          <div className="form-group">
            <label>Duration (min)</label>
            <input type="number" value={form.duration} onChange={e => set('duration', e.target.value)} placeholder="120" />
          </div>

          <div className="form-group">
            <label>Director</label>
            <input value={form.director} onChange={e => set('director', e.target.value)} placeholder="Director name" />
          </div>

          <div className="form-group">
            <label>Language</label>
            <input value={form.language} onChange={e => set('language', e.target.value)} placeholder="English" />
          </div>

          <div className="form-group span-2">
            <label>Genres *</label>
            <div className="genre-picker">
              {GENRES.map(g => (
                <button
                  key={g}
                  className={`genre-pill ${selectedGenres.includes(g) ? 'selected' : ''}`}
                  onClick={() => toggleGenre(g)}
                  type="button"
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group span-2">
            <label>Synopsis</label>
            <textarea value={form.synopsis} onChange={e => set('synopsis', e.target.value)} placeholder="Brief description..." rows={3} />
          </div>

          <div className="form-group">
            <label>Cast (comma-separated)</label>
            <input value={form.cast} onChange={e => set('cast', e.target.value)} placeholder="Actor 1, Actor 2..." />
          </div>

          <div className="form-group">
            <label>Tags (comma-separated)</label>
            <input value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="noir, cult, epic..." />
          </div>

          <div className="form-group span-2">
            <label>Poster Color</label>
            <div className="color-picker">
              {POSTER_COLORS.map(c => (
                <div
                  key={c}
                  className={`color-swatch ${form.poster === c ? 'selected' : ''}`}
                  style={{ background: `linear-gradient(135deg, ${c}, ${c}88)` }}
                  onClick={() => set('poster', c)}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
            {loading ? 'Adding...' : '+ Add to Vault'}
          </button>
          <button className="btn" onClick={onSuccess}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default AddMovieForm;
