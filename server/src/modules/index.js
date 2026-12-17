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

const models = Object.assign({}, ...modules.map((m) => m.models));

module.exports = { router, models, modules };
