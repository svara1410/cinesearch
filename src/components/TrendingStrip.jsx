import React from 'react';

export default function TrendingStrip({ movies, onClick }) {
  if (!movies.length) return null;
  return (
    <div className="trending-section">
      <h2 className="section-label">🔥 Trending Now</h2>
      <div className="trending-scroll">
        {movies.map(m => (
          <div key={m.imdbID} className="trending-card" onClick={() => onClick(m.imdbID)}>
            {m.Poster && m.Poster !== 'N/A'
              ? <img src={m.Poster} alt={m.Title} />
              : <div className="trending-placeholder">🎬</div>}
            <div className="trending-info">
              <div className="trending-title">{m.Title}</div>
              <div className="trending-year">{m.Year}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
