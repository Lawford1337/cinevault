import React, { useState, useEffect } from 'react';
import { getReviews, createReview, deleteReview } from '../api';
import { useApp } from '../context/AppContext';
import './MovieModal.css';

const Stars = ({ rating, onRate, interactive = false }) => (
  <div className="stars-row">
    {[...Array(10)].map((_, i) => (
      <span
        key={i}
        className={`star-btn ${i < rating ? 'filled' : ''}`}
        onClick={() => interactive && onRate(i + 1)}
        style={{ cursor: interactive ? 'pointer' : 'default' }}
      >★</span>
    ))}
    {rating > 0 && <span className="rating-num">{rating}/10</span>}
  </div>
);

const MovieModal = ({ movie, onClose, onDelete }) => {
  const { currentUser, showToast } = useApp();
  const [reviews, setReviews] = useState([]);
  const [reviewText, setReviewText] = useState('');
  const [myRating, setMyRating] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [avgRating, setAvgRating] = useState(null);

  useEffect(() => {
    loadReviews();
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const loadReviews = async () => {
    try {
      const res = await getReviews(movie._id);
      setReviews(res.data);
      if (res.data.length > 0) {
        const avg = res.data.reduce((s, r) => s + r.rating, 0) / res.data.length;
        setAvgRating(avg.toFixed(1));
      }
    } catch (err) { console.error(err); }
  };

  const handleSubmitReview = async () => {
    if (!currentUser) return showToast('Select a user first');
    if (myRating === 0) return showToast('Please set a rating');
    if (!reviewText.trim()) return showToast('Write a review');
    setSubmitting(true);
    try {
      await createReview({ movie_id: movie._id, user_id: currentUser.id, rating: myRating, text: reviewText });
      setReviewText('');
      setMyRating(0);
      await loadReviews();
      showToast('Review added!');
    } catch (err) {
      showToast('Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteReview = async (id) => {
    try {
      await deleteReview(id);
      await loadReviews();
      showToast('Review removed');
    } catch (err) { showToast('Failed to delete'); }
  };

  const posterBg = movie.poster?.startsWith('#')
    ? `linear-gradient(135deg, ${movie.poster}, ${movie.poster}88)`
    : 'linear-gradient(135deg, #1a1a2e, #16213e)';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>

        <div className="modal-hero" style={{ background: posterBg }}>
          <div className="modal-hero-overlay" />
          <div className="modal-hero-content">
            <div className="modal-genres">
              {movie.genre?.map(g => <span key={g} className="badge badge-accent">{g}</span>)}
            </div>
            <h1 className="modal-title">{movie.title}</h1>
            <div className="modal-meta-row">
              <span className="mono">{movie.year}</span>
              <span className="dot">·</span>
              <span className="mono">{movie.duration}m</span>
              <span className="dot">·</span>
              <span className="mono">{movie.language}</span>
              {avgRating && <>
                <span className="dot">·</span>
                <span className="mono accent">★ {avgRating} avg</span>
              </>}
            </div>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-left">
            <section>
              <h4 className="section-label">Synopsis</h4>
              <p className="synopsis-text">{movie.synopsis}</p>
            </section>

            {movie.director && (
              <section>
                <h4 className="section-label">Director</h4>
                <p className="detail-text">{movie.director}</p>
              </section>
            )}

            {movie.cast?.length > 0 && (
              <section>
                <h4 className="section-label">Cast</h4>
                <div className="cast-list">
                  {movie.cast.map(c => <span key={c} className="cast-item">{c}</span>)}
                </div>
              </section>
            )}

            {movie.tags?.length > 0 && (
              <section>
                <h4 className="section-label">Tags</h4>
                <div className="tags-list">
                  {movie.tags.map(t => <span key={t} className="badge">#{t}</span>)}
                </div>
              </section>
            )}

            <button className="btn btn-danger" style={{ marginTop: 8 }} onClick={() => onDelete(movie._id)}>
              Remove Film
            </button>
          </div>

          <div className="modal-right">
            <h4 className="section-label">Write a Review</h4>
            <div className="review-form">
              <Stars rating={myRating} onRate={setMyRating} interactive />
              <textarea
                placeholder="Share your thoughts..."
                value={reviewText}
                onChange={e => setReviewText(e.target.value)}
                rows={4}
              />
              <button className="btn btn-primary" onClick={handleSubmitReview} disabled={submitting}>
                {submitting ? 'Posting...' : 'Post Review'}
              </button>
            </div>

            <div className="reviews-list">
              <h4 className="section-label" style={{ marginBottom: 12 }}>
                Reviews <span className="mono" style={{ fontSize: 11 }}>({reviews.length})</span>
              </h4>
              {reviews.length === 0 && (
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>No reviews yet. Be the first.</p>
              )}
              {reviews.map(r => (
                <div key={r.id} className="review-item">
                  <div className="review-header">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <div className="avatar-sm" style={{ background: r.avatar_color }}>
                        {r.username[0].toUpperCase()}
                      </div>
                      <span className="review-user">{r.username}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="review-rating">★ {r.rating}/10</span>
                      {currentUser?.id === r.user_id && (
                        <button className="delete-btn" onClick={() => handleDeleteReview(r.id)}>✕</button>
                      )}
                    </div>
                  </div>
                  <p className="review-text">{r.text}</p>
                  <span className="review-date">
                    {new Date(r.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
