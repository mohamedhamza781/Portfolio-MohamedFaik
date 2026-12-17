const { Education } = require('../models');
const { makeCrud } = require('../utils/crud');

const crud = makeCrud(Education, {
  notFound: 'السجل التعليمي غير موجود',
  order: [['endDate', 'DESC'], ['createdAt', 'DESC']],
});

module.exports = { getEducation: crud.list, createEducation: crud.create, updateEducation: crud.update, deleteEducation: crud.remove };
