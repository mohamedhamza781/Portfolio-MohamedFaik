require('dotenv').config();
const { connectDB } = require('./src/shared/config/db');
const app = require('./src/app');
const auth = require('./src/modules/auth');

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
  connectDB()
    .then((ok) => ok && auth.ensureAdmin())
    .catch((err) => console.error('Admin bootstrap failed:', err.message));
});

process.on('unhandledRejection', (err) => {
  console.error(`❌ Unhandled Rejection: ${err?.message || err}`);
  server.close(() => process.exit(1));
});
