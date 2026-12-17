const { protect } = require('../auth');
const { createCrudModule } = require('../../shared/utils/crud');
const Certificate = require('./certificates.model');

module.exports = createCrudModule({
  mountPath: '/certificates',
  Model: Certificate,
  notFound: 'الشهادة غير موجودة',
  order: [['issueDate', 'DESC'], ['createdAt', 'DESC']],
  protect,
});
