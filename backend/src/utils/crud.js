const asyncHandler = require('./asyncHandler');
const ApiError = require('./ApiError');

// Strip fields clients must never set (primary key / timestamps / Mongo leftovers).
const clean = (body = {}) => {
  const { id, _id, __v, createdAt, updatedAt, ...rest } = body;
  return rest;
};

// Builds list/create/update/remove handlers for a simple collection.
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

module.exports = { makeCrud, clean };
