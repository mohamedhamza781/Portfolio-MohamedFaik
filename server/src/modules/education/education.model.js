const { sequelize } = require('../../shared/config/db');
const { base, toJSON, notEmpty, DataTypes } = require('../../shared/utils/model');

const Education = sequelize.define(
  'Education',
  {
    ...base(),
    institution: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    degree: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    field: { type: DataTypes.TEXT, defaultValue: '' },
    startDate: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    endDate: { type: DataTypes.TEXT, defaultValue: '' },
    gpa: { type: DataTypes.TEXT, defaultValue: null },
    honors: { type: DataTypes.TEXT, defaultValue: '' },
    description: { type: DataTypes.TEXT, defaultValue: '' },
    courses: { type: DataTypes.ARRAY(DataTypes.TEXT), defaultValue: [] },
    logo: { type: DataTypes.TEXT, defaultValue: null },
  },
  { tableName: 'education' }
);
Education.prototype.toJSON = toJSON;

module.exports = Education;
