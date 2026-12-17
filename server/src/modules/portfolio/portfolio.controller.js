const asyncHandler = require('../../shared/utils/asyncHandler');

const profile = require('../profile');
const settings = require('../settings');
const skills = require('../skills');
const projects = require('../projects');
const experience = require('../experience');
const education = require('../education');
const certificates = require('../certificates');

const getPortfolio = asyncHandler(async (req, res) => {
  const [p, s, sk, pr, ex, ed, ce] = await Promise.all([
    profile.service.get(),
    settings.service.get(),
    skills.service.list(),
    projects.service.list(),
    experience.service.list(),
    education.service.list(),
    certificates.service.list(),
  ]);

  res.json({
    success: true,
    data: { profile: p, settings: s, skills: sk, projects: pr, experience: ex, education: ed, certificates: ce },
  });
});

module.exports = { getPortfolio };
