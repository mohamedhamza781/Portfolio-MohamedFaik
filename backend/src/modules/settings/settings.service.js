const SiteSettings = require('./settings.model');

const SECTIONS = ['navbar', 'hero', 'about', 'contact', 'footer'];

// Singleton row — auto-created on first read.
const get = async () => {
  const [settings] = await SiteSettings.findOrCreate({ where: {}, defaults: {} });
  return settings;
};

// Merge only the sections present so each admin tab saves independently.
const update = async (body) => {
  const settings = await get();
  const patch = {};
  for (const key of SECTIONS) if (body[key] !== undefined) patch[key] = body[key];
  return settings.update(patch);
};

module.exports = { get, update };
