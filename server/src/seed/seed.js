require('dotenv').config();
const { sequelize } = require('../shared/config/db');
const { Admin, SiteSettings, Profile, Skill, Project, Experience, Education, Certificate } = require('../modules').models;
const data = require('./data');

(async () => {
  try {
    await sequelize.authenticate();

    if (process.argv.includes('--destroy')) {
      await sequelize.drop();
      console.log('🗑️  All tables dropped');
      process.exit(0);
    }

    await sequelize.sync();

    const username = process.env.ADMIN_USERNAME || 'admin';
    const resetOnly = process.argv.includes('--reset-password');
    if (resetOnly) {
      const existing = await Admin.findOne({ where: { username } });
      if (!existing) {
        console.error('Admin "' + username + '" does not exist - run npm run seed first');
        process.exit(1);
      }
      await existing.update({ password: process.env.ADMIN_PASSWORD });
      console.log('Password updated for "' + username + '"');
      process.exit(0);
    }

    const [, created] = await Admin.findOrCreate({
      where: { username },
      defaults: {
        email: process.env.ADMIN_EMAIL || 'admin@example.com',
        password: process.env.ADMIN_PASSWORD || 'admin123',
      },
    });
    console.log(created ? `👤 Admin user created — username: "${username}"` : `👤 Admin "${username}" already exists — skipped`);

    if ((await Profile.count()) === 0) await Profile.create(data.profileData);
    if ((await SiteSettings.count()) === 0) await SiteSettings.create(data.siteSettingsData || {});
    if ((await Skill.count()) === 0 && data.skillsData.length) await Skill.bulkCreate(data.skillsData);
    if ((await Project.count()) === 0 && data.projectsData.length) await Project.bulkCreate(data.projectsData);
    if ((await Experience.count()) === 0 && data.experienceData.length) await Experience.bulkCreate(data.experienceData);
    if ((await Education.count()) === 0 && data.educationData.length) await Education.bulkCreate(data.educationData);
    if ((await Certificate.count()) === 0 && data.certificatesData.length) await Certificate.bulkCreate(data.certificatesData);

    console.log('✅ Seed finished');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  }
})();
