import React from 'react';
import { useAuth } from '../context/AuthContext';

export default function Header({ query, setQuery, onSearch, loading, activeTab, setActiveTab, darkMode, setDarkMode, favourites, watchlist }) {
  const { user, logout } = useAuth();

  const handleSubmit = e => {
    e.preventDefault();
    onSearch(query, 1);
    setActiveTab('search');
  };

  return (
    <header className="header">
      <div className="header-inner">
        {/* LOGO */}
        <div className="logo" onClick={() => setActiveTab('search')}>
          <span className="logo-icon">◈</span>
          <span className="logo-text">CINE<span>SEARCH</span></span>
        </div>

        {/* SEARCH */}
        <form className="search-form" onSubmit={handleSubmit}>
          <input
            type="text" className="search-input"
            placeholder="Search movies…" value={query}
            onChange={e => setQuery(e.target.value)} autoComplete="off"
          />
          <button type="submit" className="search-btn" disabled={loading}>
            {loading ? <span className="spinner" /> : '⌕'}
          </button>
        </form>

        {/* NAV TABS */}
        <nav className="nav-tabs">
          <button className={activeTab === 'search'    ? 'nav-tab active' : 'nav-tab'} onClick={() => setActiveTab('search')}>Search</button>
          <button className={activeTab === 'favs'      ? 'nav-tab active' : 'nav-tab'} onClick={() => setActiveTab('favs')}>
            ♥ Favs {favourites.length > 0 && <span className="nav-count">{favourites.length}</span>}
          </button>
          <button className={activeTab === 'watchlist' ? 'nav-tab active' : 'nav-tab'} onClick={() => setActiveTab('watchlist')}>
            Watchlist {watchlist.length > 0 && <span className="nav-count">{watchlist.length}</span>}
          </button>
          {user
            ? <button className="nav-tab" onClick={logout}>👤 {user.name.split(' ')[0]}</button>
            : <button className={activeTab === 'auth' ? 'nav-tab active' : 'nav-tab'} onClick={() => setActiveTab('auth')}>Login</button>
          }
        </nav>

        {/* THEME TOGGLE */}
        <button className="theme-toggle" onClick={() => setDarkMode(p => !p)} title="Toggle theme">
          {darkMode ? '☀️' : '🌙'}
        </button>
      </div>
    </header>
  );
}
