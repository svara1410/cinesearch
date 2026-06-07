import React from 'react';

export default function SidePanel({ title, movies, onMovieClick, onRemove, emptyMsg, emptyIcon }) {
  return (
    <div className="side-panel">
      <h3 className="side-panel-title">
        {title} {movies.length > 0 && <span className="side-count">{movies.length}</span>}
      </h3>
      {movies.length === 0
        ? (
          <div className="empty-state">
            <div className="empty-icon">{emptyIcon}</div>
            <div className="empty-title">Nothing here yet</div>
            <p className="empty-sub">{emptyMsg}</p>
          </div>
        ) : movies.map(m => (
          <div key={m.imdbID} className="side-item">
            <div className="side-item-info" onClick={() => onMovieClick(m.imdbID)}>
              {m.Poster && m.Poster !== 'N/A'
                ? <img src={m.Poster} alt={m.Title} className="side-thumb" />
                : <div className="side-thumb-placeholder">🎬</div>}
              <div>
                <div className="side-item-title">{m.Title}</div>
                <div className="side-item-year">{m.Year}</div>
              </div>
            </div>
            <button className="side-remove" onClick={() => onRemove(m.imdbID)}>✕</button>
          </div>
        ))}
    </div>
  );
}
