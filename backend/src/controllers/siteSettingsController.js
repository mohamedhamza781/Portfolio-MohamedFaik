const asyncHandler = require('../utils/asyncHandler');
const { SiteSettings } = require('../models');

const SECTIONS = ['navbar', 'hero', 'about', 'contact', 'footer'];

const loadSettings = async () => {
  const [settings] = await SiteSettings.findOrCreate({ where: {}, defaults: {} });
  return settings;
};

// GET /api/settings (singleton — auto-created on first read)
const getSettings = asyncHandler(async (req, res) => {
  res.json({ success: true, data: await loadSettings() });
});

// PUT /api/settings — merges only the sections present in the body so each
// admin tab can save independently.
const upsertSettings = asyncHandler(async (req, res) => {
  const settings = await loadSettings();
  const patch = {};
  for (const key of SECTIONS) {
    if (req.body[key] !== undefined) patch[key] = req.body[key];
  }
  await settings.update(patch);
  res.json({ success: true, data: settings });
});

module.exports = { getSettings, upsertSettings, loadSettings };
