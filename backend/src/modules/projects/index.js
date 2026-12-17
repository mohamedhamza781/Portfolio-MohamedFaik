const Project = require('./projects.model');
const service = require('./projects.service');

module.exports = {
  mountPath: '/projects',
  router: require('./projects.routes'),
  models: { Project },
  service: { list: service.list, getById: service.getById },
};
