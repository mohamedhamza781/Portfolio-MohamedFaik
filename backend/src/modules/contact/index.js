const Contact = require('./contact.model');

module.exports = { mountPath: '/contact', router: require('./contact.routes'), models: { Contact } };
