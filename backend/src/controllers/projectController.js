const { Op } = require('sequelize');
const asyncHandler = require('../utils/asyncHandler');
const ApiError = require('../utils/ApiError');
const { Project } = require('../models');
const { makeCrud, clean } = require('../utils/crud');

const PROJECT_ORDER = [['year', 'DESC NULLS LAST'], ['createdAt', 'DESC']];

// GET /api/projects?category=&technology=
const getProjects = asyncHandler(async (req, res) => {
  const { category, technology } = req.query;
  const where = {};
  if (category && category !== 'All') where.category = category;
  if (technology) where.technologies = { [Op.contains]: [technology] };

  res.json({ success: true, data: await Project.findAll({ where, order: PROJECT_ORDER }) });
});

const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findByPk(req.params.id);
  if (!project) throw new ApiError(404, 'المشروع غير موجود');
  res.json({ success: true, data: project });
});

const crud = makeCrud(Project, { notFound: 'المشروع غير موجود', order: PROJECT_ORDER });

module.exports = {
  getProjects,
  getProjectById,
  createProject: crud.create,
  updateProject: crud.update,
  deleteProject: crud.remove,
  PROJECT_ORDER,
};
