const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
const rateLimit = require('express-rate-limit');

const routes = require('./modules').router;
const { isReady } = require('./shared/config/db');
const notFound = require('./shared/middleware/notFound');
const errorHandler = require('./shared/middleware/errorHandler');

const app = express();

// Render (and Vercel/Heroku/...) put a reverse proxy in front of the app.
// Without this, req.ip is the PROXY's address for every visitor, so the rate
// limiters below would count all visitors as one client and start returning
// 429 for everybody after 300 requests (and 5 contact messages) in total.
app.set('trust proxy', 1);

// ── Security & parsing middleware ──────────────────────
// helmet's default Cross-Origin-Resource-Policy ("same-origin") would block
// the Vercel frontend from reading responses from this (different-origin) API.
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(compression()); // gzip JSON — the aggregate payload shrinks ~5-10x
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: true }));

// ── Uploaded files (legacy local uploads) ──────────────
app.use(
  '/uploads',
  express.static(path.join(__dirname, '../uploads'), {
    setHeaders: (res) => res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin'),
  })
);

// ── CORS ────────────────────────────────────────────────
// CLIENT_URL is a comma-separated list. Trailing slashes are stripped because
// browsers send the Origin header WITHOUT one — "https://x.vercel.app/" in the
// env var would otherwise never match and every request would be blocked.
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // No Origin = curl / Postman / server-to-server / uptime pings
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(null, false); // browser blocks it; no 500 noise
    },
    credentials: true,
  })
);

// ── Logging ─────────────────────────────────────────────
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// ── Health check (before rate limit & DB guard: used by Render + uptime pings) ──
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'API is running', db: isReady(), timestamp: new Date().toISOString() });
});

// ── Global rate limiting ────────────────────────────────
app.use(
  '/api',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

// ── DB guard: the server starts listening before Postgres is connected ──
app.use('/api', (req, res, next) => {
  if (isReady()) return next();
  res.status(503).set('Retry-After', '3').json({ success: false, message: 'قاعدة البيانات قيد التشغيل، حاول بعد لحظات' });
});

// ── API routes ──────────────────────────────────────────
app.use('/api', routes);

// ── 404 + error handler (must be last) ─────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
