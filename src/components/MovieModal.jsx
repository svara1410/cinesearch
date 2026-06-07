import React, { useState, useEffect } from 'react';

function Badge({ text }) { return <span className="badge">{text}</span>; }
function Pill({ text })  { return <span className="pill">{text}</span>; }

function StarRating({ rating }) {
  const num  = parseFloat(rating) / 2;
  const full = Math.floor(num);
  const half = num - full >= 0.5;
  return (
    <span className="stars">
      {[...Array(5)].map((_, i) => (
        <span key={i} className={i < full ? 'star full' : (i === full && half ? 'star half' : 'star')}>★</span>
      ))}
      <span className="rating-num">{rating}/10</span>
    </span>
  );
}

function TrailerModal({ title, year, onClose }) {
  const query = `${title} ${year} official trailer`;
  const ytUrl = `https://www.youtube-nocookie.com/embed?listType=search&list=${encodeURIComponent(query)}&autoplay=1`;

  useEffect(() => {
    const h = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [onClose]);

  return (
    <div className="modal-overlay trailer-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="trailer-box">
        <button className="modal-close" onClick={onClose}>✕</button>
        <div className="trailer-title">{title} — Official Trailer</div>
        <div className="trailer-frame-wrap">
          <iframe src={ytUrl} title={`${title} trailer`} frameBorder="0"
            allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
        </div>
        <a className="yt-fallback"
          href={`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`}
          target="_blank" rel="noreferrer">Open on YouTube ↗</a>
      </div>
    </div>
  );
}

export default function MovieModal({ movie, onClose, onFavourite, isFav, onWatchlist, isWatchlisted }) {
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    const h = e => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', h);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', h); document.body.style.overflow = ''; };
  }, [onClose]);

  const hasPoster = movie.Poster && movie.Poster !== 'N/A';
  const genres    = movie.Genre ? movie.Genre.split(', ') : [];

  return (
    <>
      <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
        <div className="modal">
          <button className="modal-close" onClick={onClose}>✕</button>
          <div className="modal-inner">
            <div className="modal-poster">
              {hasPoster
                ? <img src={movie.Poster} alt={movie.Title} />
                : <div className="no-poster large"><span>🎬</span></div>}
            </div>
            <div className="modal-details">
              <div className="modal-meta-top">
                {movie.Year    && <Badge text={movie.Year} />}
                {movie.Rated && movie.Rated !== 'N/A'   && <Badge text={movie.Rated} />}
                {movie.Runtime && movie.Runtime !== 'N/A' && <Pill text={movie.Runtime} />}
              </div>
              <h2 className="modal-title">{movie.Title}</h2>
              {movie.imdbRating && movie.imdbRating !== 'N/A' && <StarRating rating={movie.imdbRating} />}
              <div className="modal-genres">{genres.map(g => <Pill key={g} text={g} />)}</div>
              {movie.Plot && movie.Plot !== 'N/A' && <p className="modal-plot">{movie.Plot}</p>}
              <div className="modal-actions-row">
                <button className="trailer-btn" onClick={() => setShowTrailer(true)}>▶ Watch Trailer</button>
                <button className={`modal-action-btn ${isFav ? 'active-fav' : ''}`} onClick={() => onFavourite(movie)}>
                  {isFav ? '♥ Favourited' : '♥ Favourite'}
                </button>
                <button className={`modal-action-btn ${isWatchlisted ? 'active-watch' : ''}`} onClick={() => onWatchlist(movie)}>
                  {isWatchlisted ? '✓ Watchlist' : '＋ Watchlist'}
                </button>
              </div>
              <div className="modal-crew">
                {movie.Director && movie.Director !== 'N/A' &&
                  <div><span className="crew-label">Director</span><span>{movie.Director}</span></div>}
                {movie.Actors && movie.Actors !== 'N/A' &&
                  <div><span className="crew-label">Cast</span><span>{movie.Actors}</span></div>}
                {movie.Language && movie.Language !== 'N/A' &&
                  <div><span className="crew-label">Language</span><span>{movie.Language}</span></div>}
                {movie.BoxOffice && movie.BoxOffice !== 'N/A' &&
                  <div><span className="crew-label">Box Office</span><span>{movie.BoxOffice}</span></div>}
              </div>
              <a className="imdb-link" href={`https://www.imdb.com/title/${movie.imdbID}`}
                target="_blank" rel="noreferrer">View on IMDb ↗</a>
            </div>
          </div>
        </div>
      </div>
      {showTrailer && <TrailerModal title={movie.Title} year={movie.Year} onClose={() => setShowTrailer(false)} />}
    </>
  );
}
