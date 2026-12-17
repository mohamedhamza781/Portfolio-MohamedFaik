const SiteSettings = require('./settings.model');

const SECTIONS = ['navbar', 'hero', 'about', 'contact', 'footer'];

const get = async () => {
  const [settings] = await SiteSettings.findOrCreate({ where: {}, defaults: {} });
  return settings;
};

const update = async (body) => {
  const settings = await get();
  const patch = {};
  for (const key of SECTIONS) if (body[key] !== undefined) patch[key] = body[key];
  return settings.update(patch);
};

module.exports = { get, update };
