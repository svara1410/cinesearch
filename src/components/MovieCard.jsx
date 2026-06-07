import React from 'react';

function Badge({ text }) { return <span className="badge">{text}</span>; }

export default function MovieCard({ movie, onClick, onFavourite, isFav, onWatchlist, isWatchlisted }) {
  const hasPoster = movie.Poster && movie.Poster !== 'N/A';
  return (
    <article className="movie-card" tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && onClick(movie.imdbID)}>
      <div className="card-poster" onClick={() => onClick(movie.imdbID)}>
        {hasPoster
          ? <img src={movie.Poster} alt={movie.Title} loading="lazy" />
          : <div className="no-poster"><span>🎬</span><p>{movie.Title}</p></div>}
        <div className="card-year"><Badge text={movie.Year} /></div>
        <div className="card-overlay"><span className="card-view-btn">View Details</span></div>
        <div className="card-actions">
          <button className={`action-btn ${isFav ? 'active-fav' : ''}`}
            onClick={e => { e.stopPropagation(); onFavourite(movie); }}
            title={isFav ? 'Remove favourite' : 'Add to favourites'}>♥</button>
          <button className={`action-btn ${isWatchlisted ? 'active-watch' : ''}`}
            onClick={e => { e.stopPropagation(); onWatchlist(movie); }}
            title={isWatchlisted ? 'Remove from watchlist' : 'Add to watchlist'}>＋</button>
        </div>
      </div>
      <div className="card-info" onClick={() => onClick(movie.imdbID)}>
        <h3 className="card-title">{movie.Title}</h3>
        <p className="card-type">{movie.Year}</p>
      </div>
    </article>
  );
}
