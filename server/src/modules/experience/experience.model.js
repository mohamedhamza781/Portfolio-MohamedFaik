const { sequelize } = require('../../shared/config/db');
const { base, toJSON, notEmpty, DataTypes } = require('../../shared/utils/model');

const Experience = sequelize.define(
  'Experience',
  {
    ...base(),
    company: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    role: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    type: { type: DataTypes.TEXT, defaultValue: 'Full-time' },
    location: { type: DataTypes.TEXT, defaultValue: '' },
    startDate: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    endDate: { type: DataTypes.TEXT, defaultValue: 'Present' },
    current: { type: DataTypes.BOOLEAN, defaultValue: false },
    description: { type: DataTypes.TEXT, defaultValue: '' },
    responsibilities: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] },
    technologies: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] },
    logo: { type: DataTypes.TEXT, defaultValue: null },
  },
  { tableName: 'experience' }
);
Experience.prototype.toJSON = toJSON;

module.exports = Experience;
