const Profile = require('./profile.model');
const service = require('./profile.service');

module.exports = {
  mountPath: '/profile',
  router: require('./profile.routes'),
  models: { Profile },
  service: { get: service.get },
};
