# 🎬 CineSearch

> A responsive movie discovery app built with React.js and the OMDb API.

**🔗 Live Demo:** https://cinesearch-i5ybmucmo-svaras-projects-acfaae5a.vercel.app

---

## Features

- 🔍 **Search** millions of movies instantly via REST API
- ♥ **Favourites** — save movies you love (persists across sessions)
- 📋 **Watchlist** — build your watch-later list
- 🎛️ **Filters** — filter by type (movie/series), year, sort by title or year
- 🎞️ **Movie Detail Modal** — full plot, cast, director, IMDb rating, box office
- 📱 **Fully Responsive** — works on mobile, tablet, and desktop
- ⚡ **Deployed on Vercel** with automatic CI/CD on every git push

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 (Hooks) |
| Styling | CSS3 — Variables, Flexbox, Grid, Animations |
| API | OMDb REST API |
| State | useState, useEffect, useCallback, useRef |
| Persistence | localStorage |
| Deployment | Vercel (CI/CD via GitHub) |
| Fonts | Google Fonts — Bebas Neue + DM Sans |

---

## React Concepts Used

- `useState` — search query, results, pagination, modal, favourites, watchlist, filters
- `useEffect` — API calls on mount, keyboard listeners, localStorage sync
- `useCallback` — memoised search function to avoid unnecessary re-renders
- `useRef` — input focus management
- Conditional rendering, list rendering with `.map()`, lifting state up
- REST API integration with `fetch` + `async/await` + error handling

---

## Getting Started

### 1. Get a free API key
Sign up at **https://www.omdbapi.com/apikey.aspx** — free tier, no credit card needed.

### 2. Clone and install
```bash
git clone https://github.com/svara1410/cinesearch.git
cd cinesearch
npm install
```

### 3. Add your API key
Create a `.env` file in the root:
```
REACT_APP_OMDB_KEY=your_key_here
```

### 4. Run locally
```bash
npm start
```
Opens at `http://localhost:3000`

---

## Project Structure

```
src/
├── App.jsx      # All components: MovieCard, Modal, SidePanel, main App
├── App.css      # Full styling with CSS variables and responsive design
├── index.js     # React entry point
└── index.css    # Global styles and CSS custom properties
```

---

**Built by Svara Chheda** — [LinkedIn](https://linkedin.com/in/svara-chheda) · [GitHub](https://github.com/svara1410)
