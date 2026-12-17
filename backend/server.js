require('dotenv').config();
const { connectDB } = require('./src/shared/config/db');
const app = require('./src/app'); // loads ./src/modules → registers every model

const PORT = process.env.PORT || 5000;

// Listen FIRST so Render sees the port open immediately (and /api/health
// answers while the DB is still connecting), then connect to Postgres.
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  connectDB();
});

process.on('unhandledRejection', (err) => {
  console.error(`❌ Unhandled Rejection: ${err?.message || err}`);
  server.close(() => process.exit(1));
});
