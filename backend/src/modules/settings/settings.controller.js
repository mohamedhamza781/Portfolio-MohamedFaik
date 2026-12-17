const asyncHandler = require('../../shared/utils/asyncHandler');
const service = require('./settings.service');

// GET /api/settings (public)
const getSettings = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await service.get() });
});

// PUT /api/settings (private)
const upsertSettings = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await service.update(req.body) });
});

module.exports = { getSettings, upsertSettings };
