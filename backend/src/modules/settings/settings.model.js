const { sequelize } = require('../../shared/config/db');
const { base, toJSON, DataTypes } = require('../../shared/utils/model');

// Singleton row holding the display content for Navbar / Hero / About /
// Contact / Footer. Each section is one JSONB column so tabs save independently.
const defaults = {
  navbar: () => ({ logo: '', logoFull: '', links: [], showThemeToggle: true, showResumeButton: true, resumeLabel: 'Resume' }),
  hero: () => ({ greeting: '', roles: [], ctaPrimary: { label: '', href: '#projects' }, ctaSecondary: { label: '', href: '#contact' }, showSocials: true, showScrollIndicator: true }),
  about: () => ({ sectionTitle: '', sectionSubtitle: '', highlights: [], availability: '', yearsOfExperience: '' }),
  contact: () => ({ sectionTitle: '', sectionSubtitle: '', emailLabel: '', showPhone: true, showLocation: true, showSocials: true, availabilityMessage: '' }),
  footer: () => ({ copyrightName: '', tagline: '', showSocials: true, showBackToTop: true }),
};

const SiteSettings = sequelize.define(
  'SiteSettings',
  {
    ...base(),
    navbar: { type: DataTypes.JSONB, defaultValue: defaults.navbar },
    hero: { type: DataTypes.JSONB, defaultValue: defaults.hero },
    about: { type: DataTypes.JSONB, defaultValue: defaults.about },
    contact: { type: DataTypes.JSONB, defaultValue: defaults.contact },
    footer: { type: DataTypes.JSONB, defaultValue: defaults.footer },
  },
  { tableName: 'site_settings' }
);
SiteSettings.prototype.toJSON = toJSON;

module.exports = SiteSettings;
