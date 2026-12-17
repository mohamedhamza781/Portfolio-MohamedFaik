// Public interface of the auth module.
const Admin = require('./auth.model');
const { protect } = require('./auth.middleware');

module.exports = {
  mountPath: '/auth',
  router: require('./auth.routes'),
  models: { Admin },
  protect, // route guard other modules use for admin-only endpoints
};
