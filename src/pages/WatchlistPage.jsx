import React from 'react';
import SidePanel from '../components/SidePanel';

export default function WatchlistPage({ watchlist, onMovieClick, onRemove }) {
  return (
    <div className="tab-content">
      <SidePanel
        title="My Watchlist"
        movies={watchlist}
        onMovieClick={onMovieClick}
        onRemove={onRemove}
        emptyIcon="📋"
        emptyMsg="Add movies you want to watch later and find them all here."
      />
    </div>
  );
}
