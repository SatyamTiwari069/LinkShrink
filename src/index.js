require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const { connectDB } = require('./config/db');
const { env } = require('./config/env');
const errorHandler = require('./middleware/errorHandler');
const rateLimitMiddleware = require('./middleware/rateLimit');

const shortenRoute = require('./routes/shorten');
const redirectRoute = require('./routes/redirect');
const brandsRoute = require('./routes/brands');

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ limit: '1mb', extended: true }));

// Serve frontend in production
if (env.NODE_ENV === 'production') {
  const frontendDist = path.join(__dirname, '../frontend/dist');
  app.use(express.static(frontendDist));
}

// Connect to Supabase
connectDB().catch(err => console.error('Failed to connect:', err));

// Health check
app.get('/health', (req, res) => {
  res.json({ ok: true });
});

// API Routes
app.post('/api/shorten', rateLimitMiddleware, shortenRoute);
app.post('/api/brands/verify', rateLimitMiddleware, brandsRoute.verify);
app.get('/api/brands/verify-status', brandsRoute.verifyStatus);
app.get('/api/stats/:slug', redirectRoute.stats);

// Serve index.html for root path (for frontend)
app.get('/', (req, res) => {
  if (env.NODE_ENV === 'production') {
    // Serve React app
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  } else {
    res.json({ message: 'LinkShrink API', version: '1.0.0', docs: 'POST /api/shorten' });
  }
});

// Redirect routes (must be after API routes)
app.get('/:brand/:slug', redirectRoute.redirectWithBrand);
app.get('/:slug', redirectRoute.redirect);

// Catch-all for SPA routing in production
if (env.NODE_ENV === 'production') {
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/dist/index.html'));
  });
}

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use(errorHandler);

// Start server only if not in test mode
if (require.main === module) {
  const PORT = env.PORT;
  app.listen(PORT, () => {
    console.log(`\n✅ LinkShrink running at http://localhost:${PORT}\n`);
  });
}

module.exports = app;
