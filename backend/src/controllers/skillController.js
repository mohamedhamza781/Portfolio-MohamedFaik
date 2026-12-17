const { Skill } = require('../models');
const { makeCrud } = require('../utils/crud');

const crud = makeCrud(Skill, {
  notFound: 'فئة المهارات غير موجودة',
  order: [['order', 'ASC'], ['createdAt', 'ASC']],
});

module.exports = { getSkills: crud.list, createSkill: crud.create, updateSkill: crud.update, deleteSkill: crud.remove };
