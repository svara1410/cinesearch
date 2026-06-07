const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const headers = (token) => ({
  'Content-Type': 'application/json',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

// ── AUTH ──────────────────────────────────────────────────────────────────────
export const registerUser = (name, email, password) =>
  fetch(`${BASE}/api/auth/register`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ name, email, password }),
  }).then(r => r.json());

export const loginUser = (email, password) =>
  fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ email, password }),
  }).then(r => r.json());

// ── USER ──────────────────────────────────────────────────────────────────────
export const getProfile = (token) =>
  fetch(`${BASE}/api/user/profile`, { headers: headers(token) }).then(r => r.json());

// ── WATCHLIST ─────────────────────────────────────────────────────────────────
export const addToWatchlist = (movie, token) =>
  fetch(`${BASE}/api/user/watchlist`, {
    method: 'POST',
    headers: headers(token),
    body: JSON.stringify(movie),
  }).then(r => r.json());

export const removeFromWatchlist = (imdbID, token) =>
  fetch(`${BASE}/api/user/watchlist/${imdbID}`, {
    method: 'DELETE',
    headers: headers(token),
  }).then(r => r.json());

// ── FAVOURITES ────────────────────────────────────────────────────────────────
export const addToFavourites = (movie, token) =>
  fetch(`${BASE}/api/user/favourites`, {
    method: 'POST',
    headers: headers(token),
    body: JSON.stringify(movie),
  }).then(r => r.json());

export const removeFromFavourites = (imdbID, token) =>
  fetch(`${BASE}/api/user/favourites/${imdbID}`, {
    method: 'DELETE',
    headers: headers(token),
  }).then(r => r.json());

// ── OMDB ──────────────────────────────────────────────────────────────────────
const API_KEY = process.env.REACT_APP_OMDB_KEY || 'YOUR_API_KEY_HERE';
const OMDB    = 'https://www.omdbapi.com/';

export const searchMovies = (q, page = 1, type = '') =>
  fetch(`${OMDB}?apikey=${API_KEY}&s=${encodeURIComponent(q)}&page=${page}${type ? `&type=${type}` : ''}`)
    .then(r => r.json());

export const getMovieDetail = (imdbID) =>
  fetch(`${OMDB}?apikey=${API_KEY}&i=${imdbID}&plot=full`)
    .then(r => r.json());
