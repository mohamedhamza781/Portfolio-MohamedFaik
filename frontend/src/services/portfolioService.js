/**
 * Portfolio Service
 * Currently uses mock data. To switch to real API:
 * 1. Leave VITE_USE_MOCK unset (or "false") — set it to "true" only for offline mock data
 * 2. Ensure your backend exposes the endpoints listed below
 *
 * Note: our real backend wraps every response as { success, data },
 * so real-API calls below unwrap `res.data.data` to keep the same
 * { data: ... } shape the mock branch returns (and that useApiData expects).
 */

import api from './api';
import { profileData } from '../data/profile';
import { skillsData } from '../data/skills';
import { projectsData } from '../data/projects';
import { experienceData } from '../data/experience';
import { educationData, certificatesData } from '../data/education';

// Real API by default. Mock data is opt-in (VITE_USE_MOCK=true) — it used to be
// the default, so a deploy missing the env var silently showed fake data.
const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

/**
 * GET /api/portfolio — profile, settings, skills, projects, experience,
 * education and certificates in ONE request. The promise is cached, so every
 * section that asks for its slice shares a single network call (previously:
 * 8 separate requests, each only starting after its lazy chunk loaded).
 * A failed attempt is not cached, so retries really retry.
 */
let portfolioPromise = null;
export const getPortfolio = () => {
  if (!portfolioPromise) {
    portfolioPromise = api
      .get('/portfolio')
      .then((res) => res.data.data)
      .catch((err) => {
        portfolioPromise = null;
        throw err;
      });
  }
  return portfolioPromise;
};

const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

// GET /api/profile
export const getProfile = async () => {
  if (USE_MOCK) { await delay(); return { data: profileData }; }
  return { data: (await getPortfolio()).profile };
};

// GET /api/skills
export const getSkills = async () => {
  if (USE_MOCK) { await delay(); return { data: skillsData }; }
  return { data: (await getPortfolio()).skills };
};

// GET /api/projects
export const getProjects = async (params = {}) => {
  if (USE_MOCK) {
    await delay();
    let data = [...projectsData];
    if (params.category && params.category !== 'All') {
      data = data.filter((p) => p.category === params.category);
    }
    if (params.technology) {
      data = data.filter((p) => p.technologies.includes(params.technology));
    }
    return { data };
  }
  // Filtering happens client-side on the already-loaded list: switching
  // category tabs is instant and costs no request.
  let data = (await getPortfolio()).projects || [];
  if (params.category && params.category !== 'All') {
    data = data.filter((p) => p.category === params.category);
  }
  if (params.technology) {
    data = data.filter((p) => (p.technologies || []).includes(params.technology));
  }
  return { data };
};

// GET /api/projects/:id
export const getProjectById = async (id) => {
  if (USE_MOCK) {
    await delay(200);
    const project = projectsData.find((p) => p.id === id);
    return { data: project };
  }
  const project = ((await getPortfolio()).projects || []).find((p) => p._id === id);
  return { data: project };
};

// GET /api/experience
export const getExperience = async () => {
  if (USE_MOCK) { await delay(); return { data: experienceData }; }
  return { data: (await getPortfolio()).experience };
};

// GET /api/education
export const getEducation = async () => {
  if (USE_MOCK) { await delay(); return { data: educationData }; }
  return { data: (await getPortfolio()).education };
};

// GET /api/certificates
export const getCertificates = async () => {
  if (USE_MOCK) { await delay(); return { data: certificatesData }; }
  return { data: (await getPortfolio()).certificates };
};

// POST /api/contact
export const sendContactMessage = async (formData) => {
  if (USE_MOCK) {
    await delay(800);
    console.log('[MOCK] Contact form submitted:', formData);
    return { data: { success: true, message: 'Message sent successfully!' } };
  }
  const res = await api.post('/contact', formData);
  return { data: res.data };
};

// GET /api/settings — Navbar / Hero / About / Contact / Footer display settings
export const getSettings = async () => {
  if (USE_MOCK) {
    await delay();
    return { data: { navbar: {}, hero: {}, about: {}, contact: {}, footer: {} } };
  }
  return { data: (await getPortfolio()).settings };
};