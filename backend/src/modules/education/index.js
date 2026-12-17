const { protect } = require('../auth');
const { createCrudModule } = require('../../shared/utils/crud');
const Education = require('./education.model');

module.exports = createCrudModule({
  mountPath: '/education',
  Model: Education,
  notFound: 'السجل التعليمي غير موجود',
  order: [['endDate', 'DESC'], ['createdAt', 'DESC']],
  protect,
});
