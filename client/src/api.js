import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Movies (MongoDB)
export const getMovies = (params) => api.get('/movies', { params });
export const getMovie = (id) => api.get(`/movies/${id}`);
export const createMovie = (data) => api.post('/movies', data);
export const updateMovie = (id, data) => api.put(`/movies/${id}`, data);
export const deleteMovie = (id) => api.delete(`/movies/${id}`);
export const getGenres = () => api.get('/movies/meta/genres');
export const seedMovies = () => api.get('/seed');

// Reviews (PostgreSQL)
export const getReviews = (movieId) => api.get(`/reviews/movie/${movieId}`);
export const createReview = (data) => api.post('/reviews', data);
export const deleteReview = (id) => api.delete(`/reviews/${id}`);
export const getMovieRating = (movieId) => api.get(`/reviews/rating/${movieId}`);

// Users (PostgreSQL)
export const getUsers = () => api.get('/users');
export const createUser = (data) => api.post('/users', data);
