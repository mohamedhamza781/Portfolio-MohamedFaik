const { protect } = require('../auth');
const { createCrudModule } = require('../../shared/utils/crud');
const Experience = require('./experience.model');

module.exports = createCrudModule({
  mountPath: '/experience',
  Model: Experience,
  notFound: 'الخبرة غير موجودة',
  order: [['current', 'DESC'], ['createdAt', 'DESC']],
  protect,
});
