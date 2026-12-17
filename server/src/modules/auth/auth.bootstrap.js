const Admin = require('./auth.model');

const ensureAdmin = async () => {
  const username = (process.env.ADMIN_USERNAME || '').trim();
  const password = process.env.ADMIN_PASSWORD || '';

  if (!username || !password) {
    console.warn('ADMIN_USERNAME / ADMIN_PASSWORD not set - skipping admin bootstrap');
    return;
  }

  const existing = await Admin.findOne({ where: { username } });

  if (!existing) {
    await Admin.create({ username, password, email: process.env.ADMIN_EMAIL || null });
    console.log(`Admin "${username}" created`);
    return;
  }

  if (process.env.ADMIN_FORCE_RESET === 'true') {
    await existing.update({ password });
    console.log(`Admin "${username}" password reset from ADMIN_PASSWORD`);
  }
};

module.exports = { ensureAdmin };
