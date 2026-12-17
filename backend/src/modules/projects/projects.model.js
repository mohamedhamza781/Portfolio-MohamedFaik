const { sequelize } = require('../../shared/config/db');
const { base, toJSON, notEmpty, DataTypes } = require('../../shared/utils/model');

const Project = sequelize.define(
  'Project',
  {
    ...base(),
    title: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    description: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    longDescription: { type: DataTypes.TEXT, defaultValue: '' },
    image: { type: DataTypes.TEXT, defaultValue: null }, // cover image
    images: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] }, // gallery
    technologies: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] },
    category: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    github: { type: DataTypes.TEXT, defaultValue: '' },
    demo: { type: DataTypes.TEXT, defaultValue: '' },
    featured: { type: DataTypes.BOOLEAN, defaultValue: false },
    year: { type: DataTypes.INTEGER },
  },
  { tableName: 'projects', indexes: [{ fields: ['category'] }] }
);
Project.prototype.toJSON = toJSON;

module.exports = Project;
