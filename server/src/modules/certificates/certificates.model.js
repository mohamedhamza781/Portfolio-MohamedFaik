const { sequelize } = require('../../shared/config/db');
const { base, toJSON, notEmpty, DataTypes } = require('../../shared/utils/model');

const Certificate = sequelize.define(
  'Certificate',
  {
    ...base(),
    title: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    issuer: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    issueDate: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    expiryDate: { type: DataTypes.TEXT, defaultValue: null },
    credentialId: { type: DataTypes.TEXT, defaultValue: '' },
    credentialUrl: { type: DataTypes.TEXT, defaultValue: '' },
    category: { type: DataTypes.TEXT, defaultValue: '' },
    color: { type: DataTypes.TEXT, defaultValue: '#1A1A1A' },
    icon: { type: DataTypes.TEXT, defaultValue: '' },
    image: { type: DataTypes.TEXT, defaultValue: null },
  },
  { tableName: 'certificates' }
);
Certificate.prototype.toJSON = toJSON;

module.exports = Certificate;
