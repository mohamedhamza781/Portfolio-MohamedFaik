const { Experience } = require('../models');
const { makeCrud } = require('../utils/crud');

const crud = makeCrud(Experience, {
  notFound: 'الخبرة غير موجودة',
  order: [['current', 'DESC'], ['createdAt', 'DESC']],
});

module.exports = { getExperience: crud.list, createExperience: crud.create, updateExperience: crud.update, deleteExperience: crud.remove };
