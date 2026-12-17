const { Sequelize } = require('sequelize');

const url = process.env.DATABASE_URL;
if (!url) {
  console.error('❌ DATABASE_URL is not set (expected a PostgreSQL connection string)');
  process.exit(1);
}

const isLocal = /@(localhost|127\.0\.0\.1)/.test(url);
const isRenderInternal = /@dpg-[^./]+(:\d+)?\//.test(url);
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

const connectDB = async (attempts = 10) => {
  for (let i = 1; i <= attempts; i++) {
    try {
      await sequelize.authenticate();
      await sequelize.sync();
      await sequelize.query('ALTER TABLE certificates ADD COLUMN IF NOT EXISTS image TEXT');
      ready = true;
      console.log('✅ PostgreSQL connected & tables synced');
      return true;
    } catch (err) {
      console.error(`❌ PostgreSQL connection failed (${i}/${attempts}): ${err.message}`);
      await new Promise((r) => setTimeout(r, Math.min(2000 * i, 10000)));
    }
  }
  console.error('❌ Giving up on PostgreSQL connection');
  return false;
};

module.exports = { sequelize, connectDB, isReady };
