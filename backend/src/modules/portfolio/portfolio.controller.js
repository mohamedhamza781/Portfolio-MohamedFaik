const asyncHandler = require('../../shared/utils/asyncHandler');
// Only other modules' PUBLIC interface (their index.js) — never their internals.
const profile = require('../profile');
const settings = require('../settings');
const skills = require('../skills');
const projects = require('../projects');
const experience = require('../experience');
const education = require('../education');
const certificates = require('../certificates');

// GET /api/portfolio — everything the public site needs in ONE request
// (queries run in parallel).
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
