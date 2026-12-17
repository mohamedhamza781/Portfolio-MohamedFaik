const Admin = require('./auth.model');
const { protect } = require('./auth.middleware');
const { ensureAdmin } = require('./auth.bootstrap');

module.exports = {
  mountPath: '/auth',
  router: require('./auth.routes'),
  models: { Admin },
  ensureAdmin,
  protect,
};
