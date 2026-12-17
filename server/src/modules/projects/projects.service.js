const { Op } = require('sequelize');
const Project = require('./projects.model');

const ORDER = [['year', 'DESC NULLS LAST'], ['createdAt', 'DESC']];

const list = ({ category, technology } = {}) => {
  const where = {};
  if (category && category !== 'All') where.category = category;
  if (technology) where.technologies = { [Op.contains]: [technology] };
  return Project.findAll({ where, order: ORDER });
};

const getById = (id) => Project.findByPk(id);

module.exports = { list, getById, ORDER };
