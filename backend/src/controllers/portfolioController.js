const asyncHandler = require('../utils/asyncHandler');
const { Profile, Skill, Project, Experience, Education, Certificate } = require('../models');
const { PROJECT_ORDER } = require('./projectController');
const { loadSettings } = require('./siteSettingsController');

// @desc    Everything the public site needs, in ONE request (queries run in
//          parallel). Replaces 7 separate round-trips on page load — the
//          biggest single win when the API is on a slow / cold-start host.
// @route   GET /api/portfolio
// @access  Public
const getPortfolio = asyncHandler(async (req, res) => {
  const [profile, settings, skills, projects, experience, education, certificates] = await Promise.all([
    Profile.findOne({ order: [['createdAt', 'ASC']] }),
    loadSettings(),
    Skill.findAll({ order: [['order', 'ASC'], ['createdAt', 'ASC']] }),
    Project.findAll({ order: PROJECT_ORDER }),
    Experience.findAll({ order: [['current', 'DESC'], ['createdAt', 'DESC']] }),
    Education.findAll({ order: [['endDate', 'DESC'], ['createdAt', 'DESC']] }),
    Certificate.findAll({ order: [['issueDate', 'DESC'], ['createdAt', 'DESC']] }),
  ]);

  res.json({
    success: true,
    data: { profile, settings, skills, projects, experience, education, certificates },
  });
});

module.exports = { getPortfolio };
