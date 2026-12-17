const { Sequelize } = require('sequelize');

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('❌ DATABASE_URL is not set (expected a PostgreSQL connection string)');
  process.exit(1);
}

// Render's *internal* URL needs no SSL; the *external* URL (and most hosted
// Postgres: Neon, Supabase...) requires it. Auto-detect, override with DATABASE_SSL=true|false.
const isLocal = /@(localhost|127\.0\.0\.1)/.test(url);
const isRenderInternal = /@dpg-[^./]+(:\d+)?\//.test(url); // no dot in host => internal network
const useSsl =
  process.env.DATABASE_SSL !== undefined
    ? process.env.DATABASE_SSL === 'true'
    : !isLocal && !isRenderInternal;

const sequelize = new Sequelize(url, {
  dialect: 'postgres',
  logging: false,
  dialectOptions: useSsl ? { ssl: { require: true, rejectUnauthorized: false } } : {},
  pool: { max: 8, min: 0, idle: 10000, acquire: 30000 },
});

let ready = false;
const isReady = () => ready;

// Models must already be registered (server.js / seed require ./modules first).
// Connects (with retries — a freshly-woken DB may need a few seconds) and
// creates any missing tables. Never exits the process: the HTTP server is
// already listening, so /api/health stays up while the DB comes online.
const connectDB = async (attempts = 10) => {
  for (let i = 1; i <= attempts; i++) {
    try {
      await sequelize.authenticate();
      await sequelize.sync();
      ready = true;
      console.log('✅ PostgreSQL connected & tables synced');
      return;
    } catch (err) {
      console.error(`❌ PostgreSQL connection failed (${i}/${attempts}): ${err.message}`);
      await new Promise((r) => setTimeout(r, Math.min(2000 * i, 10000)));
    }
  }
  console.error('❌ Giving up on PostgreSQL connection');
};

module.exports = { sequelize, connectDB, isReady };
