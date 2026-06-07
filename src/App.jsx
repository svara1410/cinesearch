import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import { AuthProvider, useAuth } from './context/AuthContext';
import Header        from './components/Header';
import MovieModal    from './components/MovieModal';
import HomePage      from './pages/HomePage';
import FavouritesPage from './pages/FavouritesPage';
import WatchlistPage  from './pages/WatchlistPage';
import AuthPage       from './pages/AuthPage';
import { getMovieDetail, addToFavourites, removeFromFavourites, addToWatchlist, removeFromWatchlist } from './api';

function AppInner() {
  const { user, token, setUser } = useAuth();
  const [darkMode,  setDarkMode]  = useState(true);
  const [activeTab, setActiveTab] = useState('search');
  const [query,     setQuery]     = useState('');
  const [selected,  setSelected]  = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [loading,   setLoading]   = useState(false);
  const searchFnRef = useRef(null);

  // favourites & watchlist — use DB if logged in, else localStorage
  const [favourites, setFavourites] = useState(() => JSON.parse(localStorage.getItem('cs_favs')  || '[]'));
  const [watchlist,  setWatchlist]  = useState(() => JSON.parse(localStorage.getItem('cs_watch') || '[]'));

  // Sync from user when logged in
  useEffect(() => {
    if (user) {
      setFavourites(user.favourites || []);
      setWatchlist(user.watchlist   || []);
    }
  }, [user]);

  // Persist locally when not logged in
  useEffect(() => { if (!user) localStorage.setItem('cs_favs',  JSON.stringify(favourites)); }, [favourites, user]);
  useEffect(() => { if (!user) localStorage.setItem('cs_watch', JSON.stringify(watchlist));  }, [watchlist,  user]);

  // Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  // Open movie detail
  const handleCardClick = async imdbID => {
    setDetailLoading(true);
    try {
      const data = await getMovieDetail(imdbID);
      if (data.Response === 'True') setSelected(data);
    } catch {}
    setDetailLoading(false);
  };

  // Favourites
  const toggleFav = async movie => {
    const exists = favourites.find(m => m.imdbID === movie.imdbID);
    if (user && token) {
      try {
        const updated = exists
          ? await removeFromFavourites(movie.imdbID, token)
          : await addToFavourites(movie, token);
        setFavourites(updated);
        setUser(prev => ({ ...prev, favourites: updated }));
      } catch {}
    } else {
      setFavourites(prev => exists ? prev.filter(m => m.imdbID !== movie.imdbID) : [...prev, movie]);
    }
  };

  // Watchlist
  const toggleWatch = async movie => {
    const exists = watchlist.find(m => m.imdbID === movie.imdbID);
    if (user && token) {
      try {
        const updated = exists
          ? await removeFromWatchlist(movie.imdbID, token)
          : await addToWatchlist(movie, token);
        setWatchlist(updated);
        setUser(prev => ({ ...prev, watchlist: updated }));
      } catch {}
    } else {
      setWatchlist(prev => exists ? prev.filter(m => m.imdbID !== movie.imdbID) : [...prev, movie]);
    }
  };

  const isFav   = id => favourites.some(m => m.imdbID === id);
  const isWatch = id => watchlist.some(m  => m.imdbID === id);

  const handleSearch = (q, pg) => {
    setQuery(q);
    setActiveTab('search');
    if (searchFnRef.current) searchFnRef.current(q, pg);
  };

  return (
    <div className="app">
      <Header
        query={query} setQuery={setQuery}
        onSearch={handleSearch} loading={loading}
        activeTab={activeTab} setActiveTab={setActiveTab}
        darkMode={darkMode} setDarkMode={setDarkMode}
        favourites={favourites} watchlist={watchlist}
      />

      <main className="main">
        {activeTab === 'auth'      && <AuthPage onSuccess={() => setActiveTab('search')} />}
        {activeTab === 'favs'      && <FavouritesPage favourites={favourites} onMovieClick={handleCardClick} onRemove={id => toggleFav({ imdbID: id })} />}
        {activeTab === 'watchlist' && <WatchlistPage  watchlist={watchlist}   onMovieClick={handleCardClick} onRemove={id => toggleWatch({ imdbID: id })} />}
        {activeTab === 'search'    && (
          <HomePage
            onMovieClick={handleCardClick}
            onFavourite={toggleFav} isFav={isFav}
            onWatchlist={toggleWatch} isWatch={isWatch}
            query={query} setQuery={setQuery}
            onSearchResults={fn => { searchFnRef.current = fn; }}
          />
        )}
      </main>

      <footer className="footer">
        <p>Built with React, Node.js &amp; MongoDB · <a href="https://github.com/svara1410" target="_blank" rel="noreferrer">github.com/svara1410</a></p>
      </footer>

      {detailLoading && (
        <div className="modal-overlay"><div className="modal-loader"><span className="spinner large" /></div></div>
      )}
      {selected && (
        <MovieModal movie={selected} onClose={() => setSelected(null)}
          onFavourite={toggleFav} isFav={isFav(selected.imdbID)}
          onWatchlist={toggleWatch} isWatchlisted={isWatch(selected.imdbID)} />
      )}
    </div>
  );
}

export default function App() {
  return <AuthProvider><AppInner /></AuthProvider>;
}
