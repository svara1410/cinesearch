const router  = require('express').Router();
const protect = require('../middleware/auth');
const User    = require('../models/User');

// GET /api/user/profile
router.get('/profile', protect, async (req, res) => {
  res.json({
    _id:        req.user._id,
    name:       req.user.name,
    email:      req.user.email,
    watchlist:  req.user.watchlist,
    favourites: req.user.favourites,
  });
});

// POST /api/user/watchlist  — add movie
router.post('/watchlist', protect, async (req, res) => {
  try {
    const { imdbID, Title, Year, Poster } = req.body;
    const user = await User.findById(req.user._id);
    const already = user.watchlist.find(m => m.imdbID === imdbID);
    if (already) return res.status(400).json({ message: 'Already in watchlist' });
    user.watchlist.push({ imdbID, Title, Year, Poster });
    await user.save();
    res.json(user.watchlist);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// DELETE /api/user/watchlist/:imdbID  — remove movie
router.delete('/watchlist/:imdbID', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.watchlist = user.watchlist.filter(m => m.imdbID !== req.params.imdbID);
    await user.save();
    res.json(user.watchlist);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// POST /api/user/favourites  — add movie
router.post('/favourites', protect, async (req, res) => {
  try {
    const { imdbID, Title, Year, Poster } = req.body;
    const user = await User.findById(req.user._id);
    const already = user.favourites.find(m => m.imdbID === imdbID);
    if (already) return res.status(400).json({ message: 'Already in favourites' });
    user.favourites.push({ imdbID, Title, Year, Poster });
    await user.save();
    res.json(user.favourites);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

// DELETE /api/user/favourites/:imdbID  — remove movie
router.delete('/favourites/:imdbID', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.favourites = user.favourites.filter(m => m.imdbID !== req.params.imdbID);
    await user.save();
    res.json(user.favourites);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
