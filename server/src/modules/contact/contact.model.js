const { sequelize } = require('../../shared/config/db');
const { base, toJSON, notEmpty, DataTypes } = require('../../shared/utils/model');

const Contact = sequelize.define(
  'Contact',
  {
    ...base(),
    name: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    email: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty, set(v) { this.setDataValue('email', String(v || '').trim().toLowerCase()); } },
    subject: { type: DataTypes.TEXT, defaultValue: '' },
    message: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    read: { type: DataTypes.BOOLEAN, defaultValue: false },
    ip: { type: DataTypes.TEXT, defaultValue: '' },
  },
  { tableName: 'contacts', indexes: [{ fields: ['createdAt'] }, { fields: ['read'] }] }
);
Contact.prototype.toJSON = toJSON;

module.exports = Contact;
