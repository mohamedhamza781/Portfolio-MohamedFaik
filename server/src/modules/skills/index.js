const { protect } = require('../auth');
const { createCrudModule } = require('../../shared/utils/crud');
const Skill = require('./skills.model');

module.exports = createCrudModule({
  mountPath: '/skills',
  Model: Skill,
  notFound: 'فئة المهارات غير موجودة',
  order: [['order', 'ASC'], ['createdAt', 'ASC']],
  protect,
});
