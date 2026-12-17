const Admin = require('./auth.model');
const { protect } = require('./auth.middleware');

module.exports = {
  mountPath: '/auth',
  router: require('./auth.routes'),
  models: { Admin },
  protect,
};
