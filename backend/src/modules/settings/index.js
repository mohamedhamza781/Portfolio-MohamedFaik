const SiteSettings = require('./settings.model');
const service = require('./settings.service');

module.exports = {
  mountPath: '/settings',
  router: require('./settings.routes'),
  models: { SiteSettings },
  service: { get: service.get },
};
