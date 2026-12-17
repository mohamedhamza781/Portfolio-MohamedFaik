/**
 * Module registry — the ONLY place that knows which modules exist.
 *
 * Each module's index.js is its public interface:
 *   { mountPath, router, models, service?, protect? }
 * Modules may import each other ONLY through that index.js
 * (enforced by `npm run check:boundaries`).
 */
const express = require('express');

const modules = [
  require('./auth'),
  require('./portfolio'),
  require('./profile'),
  require('./settings'),
  require('./skills'),
  require('./projects'),
  require('./experience'),
  require('./education'),
  require('./certificates'),
  require('./contact'),
  require('./uploads'),
];

const router = express.Router();
for (const m of modules) router.use(m.mountPath, m.router);

// Importing the modules above already registered every Sequelize model.
const models = Object.assign({}, ...modules.map((m) => m.models));

module.exports = { router, models, modules };
