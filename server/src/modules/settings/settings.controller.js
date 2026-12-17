const asyncHandler = require('../../shared/utils/asyncHandler');
const service = require('./settings.service');

const getSettings = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await service.get() });
});

const upsertSettings = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await service.update(req.body) });
});

module.exports = { getSettings, upsertSettings };
