import api from './api';
import { profileData } from '../data/profile';
import { skillsData } from '../data/skills';
import { projectsData } from '../data/projects';
import { experienceData } from '../data/experience';
import { educationData, certificatesData } from '../data/education';

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';

const CACHE_KEY = 'portfolio_cache_v1';
const CACHE_WAIT_MS = 1200;

const readCache = () => {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY));
  } catch {
    return null;
  }
};

const writeCache = (data) => {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
  } catch {}
};

let portfolioPromise = null;
export const getPortfolio = () => {
  if (!portfolioPromise) {
    const cached = readCache();
    const network = api.get('/portfolio').then((res) => {
      writeCache(res.data.data);
      return res.data.data;
    });

    if (cached) {
      const fallback = network.catch(() => cached);
      const timer = new Promise((resolve) => setTimeout(() => resolve(cached), CACHE_WAIT_MS));
      portfolioPromise = Promise.race([fallback, timer]);
    } else {
      portfolioPromise = network.catch((err) => {
        portfolioPromise = null;
        throw err;
      });
    }
  }
  return portfolioPromise;
};

const delay = (ms = 400) => new Promise((res) => setTimeout(res, ms));

export const getProfile = async () => {
  if (USE_MOCK) { await delay(); return { data: profileData }; }
  return { data: (await getPortfolio()).profile };
};

export const getSkills = async () => {
  if (USE_MOCK) { await delay(); return { data: skillsData }; }
  return { data: (await getPortfolio()).skills };
};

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

  let data = (await getPortfolio()).projects || [];
  if (params.category && params.category !== 'All') {
    data = data.filter((p) => p.category === params.category);
  }
  if (params.technology) {
    data = data.filter((p) => (p.technologies || []).includes(params.technology));
  }
  return { data };
};

export const getProjectById = async (id) => {
  if (USE_MOCK) {
    await delay(200);
    const project = projectsData.find((p) => p.id === id);
    return { data: project };
  }
  const project = ((await getPortfolio()).projects || []).find((p) => p._id === id);
  return { data: project };
};

export const getExperience = async () => {
  if (USE_MOCK) { await delay(); return { data: experienceData }; }
  return { data: (await getPortfolio()).experience };
};

export const getEducation = async () => {
  if (USE_MOCK) { await delay(); return { data: educationData }; }
  return { data: (await getPortfolio()).education };
};

export const getCertificates = async () => {
  if (USE_MOCK) { await delay(); return { data: certificatesData }; }
  return { data: (await getPortfolio()).certificates };
};

export const sendContactMessage = async (formData) => {
  if (USE_MOCK) {
    await delay(800);
    console.log('[MOCK] Contact form submitted:', formData);
    return { data: { success: true, message: 'Message sent successfully!' } };
  }
  const res = await api.post('/contact', formData);
  return { data: res.data };
};

export const getSettings = async () => {
  if (USE_MOCK) {
    await delay();
    return { data: { navbar: {}, hero: {}, about: {}, contact: {}, footer: {} } };
  }
  return { data: (await getPortfolio()).settings };
};
