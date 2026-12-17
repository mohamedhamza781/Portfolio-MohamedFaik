const { sequelize } = require('../../shared/config/db');
const { base, toJSON, DataTypes } = require('../../shared/utils/model');

// Singleton row: only one profile exists. Starts empty; filled from the admin dashboard.
const Profile = sequelize.define(
  'Profile',
  {
    ...base(),
    name: { type: DataTypes.TEXT, defaultValue: '' },
    title: { type: DataTypes.TEXT, defaultValue: '' },
    tagline: { type: DataTypes.TEXT, defaultValue: '' },
    email: { type: DataTypes.TEXT, defaultValue: '' },
    phone: { type: DataTypes.TEXT, defaultValue: '' },
    location: { type: DataTypes.TEXT, defaultValue: '' },
    avatar: { type: DataTypes.TEXT, defaultValue: null },
    bio: { type: DataTypes.TEXT, defaultValue: '' },
    shortBio: { type: DataTypes.TEXT, defaultValue: '' },
    resumeUrl: { type: DataTypes.TEXT, defaultValue: '' },
    resumePublicId: { type: DataTypes.TEXT, defaultValue: '' },
    social: {
      type: DataTypes.JSONB,
      defaultValue: { github: '', linkedin: '', twitter: '', instagram: '', whatsapp: '' },
    },
    stats: { type: DataTypes.JSONB, defaultValue: [] },
  },
  { tableName: 'profiles' }
);
Profile.prototype.toJSON = toJSON;

module.exports = Profile;
