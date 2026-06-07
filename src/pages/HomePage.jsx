import React, { useState, useEffect, useCallback } from 'react';
import MovieCard from '../components/MovieCard';
import TrendingStrip from '../components/TrendingStrip';
import { searchMovies } from '../api';

const TRENDING = ['Oppenheimer','Dune Part Two','Poor Things','Killers of the Flower Moon','Past Lives','Anatomy of a Fall'];
const FEATURED = ['Inception','The Dark Knight','Parasite','Interstellar','Pulp Fiction','The Godfather','Whiplash','Arrival'];

export default function HomePage({ onMovieClick, onFavourite, isFav, onWatchlist, isWatch, query, setQuery, onSearchResults }) {
  const [featured,  setFeatured]  = useState([]);
  const [trending,  setTrending]  = useState([]);
  const [results,   setResults]   = useState([]);
  const [total,     setTotal]     = useState(0);
  const [page,      setPage]      = useState(1);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState('');
  const [typeFilter,setTypeFilter]= useState('');
  const [yearFilter,setYearFilter]= useState('');
  const [sortBy,    setSortBy]    = useState('');

  // Load featured + trending on mount
  useEffect(() => {
    Promise.all(FEATURED.map(t => searchMovies(t, 1)))
      .then(rs => setFeatured(rs.filter(r => r.Response === 'True' && r.Search).map(r => r.Search[0])))
      .catch(() => {});
    Promise.all(TRENDING.map(t => searchMovies(t, 1)))
      .then(rs => setTrending(rs.filter(r => r.Response === 'True' && r.Search).map(r => r.Search[0])))
      .catch(() => {});
  }, []);

  const doSearch = useCallback(async (q, pg = 1, type = typeFilter) => {
    if (!q.trim()) return;
    setLoading(true); setError('');
    if (pg === 1) setResults([]);
    try {
      const data = await searchMovies(q, pg, type);
      if (data.Response === 'True') {
        setResults(prev => pg === 1 ? data.Search : [...prev, ...data.Search]);
        setTotal(parseInt(data.totalResults, 10));
      } else {
        setError(data.Error || 'No movies found.');
        if (pg === 1) setResults([]);
      }
    } catch { setError('Network error.'); }
    setLoading(false);
  }, [typeFilter]);

  // Expose search to parent (Header)
  useEffect(() => {
    onSearchResults && onSearchResults(doSearch);
  }, [doSearch, onSearchResults]);

  const handleLoadMore = () => { const next = page + 1; setPage(next); doSearch(query, next); };

  let display = [...results];
  if (yearFilter) display = display.filter(m => m.Year?.startsWith(yearFilter));
  if (sortBy === 'year_desc') display.sort((a,b) => parseInt(b.Year) - parseInt(a.Year));
  if (sortBy === 'year_asc')  display.sort((a,b) => parseInt(a.Year) - parseInt(b.Year));
  if (sortBy === 'title')     display.sort((a,b) => a.Title.localeCompare(b.Title));

  const isSearching = results.length > 0 || error;
  const hasMore     = results.length < total;

  if (isSearching) return (
    <section className="results-section">
      <div className="filters-bar">
        <div className="filters-left">
          {total > 0 && <p className="results-count"><span>{total.toLocaleString()}</span> results for "{query}"</p>}
        </div>
        <div className="filters-right">
          <select className="filter-select" value={typeFilter}
            onChange={e => { setTypeFilter(e.target.value); setPage(1); doSearch(query, 1, e.target.value); }}>
            <option value="">All Types</option>
            <option value="movie">Movies</option>
            <option value="series">Series</option>
            <option value="episode">Episodes</option>
          </select>
          <input className="filter-input" type="text" placeholder="Year e.g. 2023"
            value={yearFilter} onChange={e => setYearFilter(e.target.value)} maxLength={4} />
          <select className="filter-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="">Sort by</option>
            <option value="year_desc">Year ↓</option>
            <option value="year_asc">Year ↑</option>
            <option value="title">Title A–Z</option>
          </select>
        </div>
      </div>
      {error && <p className="error-msg">{error}</p>}
      <div className="grid">
        {display.map(m => (
          <MovieCard key={m.imdbID} movie={m} onClick={onMovieClick}
            onFavourite={onFavourite} isFav={isFav(m.imdbID)}
            onWatchlist={onWatchlist} isWatchlisted={isWatch(m.imdbID)} />
        ))}
      </div>
      {loading && <div className="loading-row">{[...Array(4)].map((_,i) => <div key={i} className="skeleton-card"/>)}</div>}
      {!loading && hasMore && (
        <div className="load-more-wrap">
          <button className="load-more-btn" onClick={handleLoadMore}>Load More</button>
        </div>
      )}
    </section>
  );

  return (
    <section className="hero">
      <div className="hero-text">
        <h1 className="hero-title">Discover<br /><span>Every Film.</span></h1>
        <p className="hero-sub">Search millions of movies. Watch trailers. Save favourites. Build your watchlist.</p>
      </div>
      <TrendingStrip movies={trending} onClick={onMovieClick} />
      {featured.length > 0 && (
        <div className="featured-section">
          <h2 className="section-label">⭐ Featured Films</h2>
          <div className="grid">
            {featured.map(m => (
              <MovieCard key={m.imdbID} movie={m} onClick={onMovieClick}
                onFavourite={onFavourite} isFav={isFav(m.imdbID)}
                onWatchlist={onWatchlist} isWatchlisted={isWatch(m.imdbID)} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
