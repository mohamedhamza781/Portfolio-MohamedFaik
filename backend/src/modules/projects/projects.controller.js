const asyncHandler = require('../../shared/utils/asyncHandler');
const ApiError = require('../../shared/utils/ApiError');
const { makeCrud } = require('../../shared/utils/crud');
const Project = require('./projects.model');
const service = require('./projects.service');

const NOT_FOUND = 'المشروع غير موجود';

// GET /api/projects?category=&technology=
const getProjects = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await service.list(req.query) });
});

// GET /api/projects/:id
const getProjectById = asyncHandler(async (req, res) => {
  const project = await service.getById(req.params.id);
  if (!project) throw new ApiError(404, NOT_FOUND);
  res.json({ success: true, data: project });
});

const crud = makeCrud(Project, { notFound: NOT_FOUND, order: service.ORDER });

module.exports = {
  getProjects,
  getProjectById,
  createProject: crud.create,
  updateProject: crud.update,
  deleteProject: crud.remove,
};
