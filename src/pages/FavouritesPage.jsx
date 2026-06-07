import React from 'react';
import SidePanel from '../components/SidePanel';

export default function FavouritesPage({ favourites, onMovieClick, onRemove }) {
  return (
    <div className="tab-content">
      <SidePanel
        title="My Favourites"
        movies={favourites}
        onMovieClick={onMovieClick}
        onRemove={onRemove}
        emptyIcon="♥"
        emptyMsg="Search for a movie and tap the heart to save your favourites here."
      />
    </div>
  );
}
