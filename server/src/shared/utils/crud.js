const express = require('express');
const asyncHandler = require('./asyncHandler');
const ApiError = require('./ApiError');
const cacheControl = require('../middleware/cacheControl');

const clean = (body = {}) => {
  const { id, _id, __v, createdAt, updatedAt, ...rest } = body;
  return rest;
};

const makeCrud = (Model, { notFound, order }) => ({
  list: asyncHandler(async (req, res) => {
    res.json({ success: true, data: await Model.findAll({ order }) });
  }),
  create: asyncHandler(async (req, res) => {
    const item = await Model.create(clean(req.body));
    res.status(201).json({ success: true, data: item });
  }),
  update: asyncHandler(async (req, res) => {
    const item = await Model.findByPk(req.params.id);
    if (!item) throw new ApiError(404, notFound);
    await item.update(clean(req.body));
    res.json({ success: true, data: item });
  }),
  remove: asyncHandler(async (req, res) => {
    const item = await Model.findByPk(req.params.id);
    if (!item) throw new ApiError(404, notFound);
    await item.destroy();
    res.json({ success: true, data: {} });
  }),
});

const createCrudModule = ({ mountPath, Model, notFound, order, protect }) => {
  const h = makeCrud(Model, { notFound, order });
  const router = express.Router();
  router.get('/', cacheControl(), h.list);
  router.post('/', protect, h.create);
  router.put('/:id', protect, h.update);
  router.delete('/:id', protect, h.remove);

  return {
    mountPath,
    router,
    models: { [Model.name]: Model },

    service: { list: () => Model.findAll({ order }) },
  };
};

module.exports = { makeCrud, createCrudModule, clean };
