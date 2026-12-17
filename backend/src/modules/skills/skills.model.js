const { sequelize } = require('../../shared/config/db');
const { base, toJSON, notEmpty, DataTypes } = require('../../shared/utils/model');

// One row per skill *category* (Frontend, Backend, ...). `skills` = [{ name, level 0-100 }]
const Skill = sequelize.define(
  'Skill',
  {
    ...base(),
    category: { type: DataTypes.TEXT, allowNull: false, validate: notEmpty },
    icon: { type: DataTypes.TEXT, defaultValue: '' },
    color: { type: DataTypes.TEXT, defaultValue: '#1A1A1A' },
    skills: {
      type: DataTypes.JSONB,
      defaultValue: [],
      validate: {
        validItems(value) {
          if (!Array.isArray(value)) throw new Error('skills يجب أن تكون مصفوفة');
          for (const s of value) {
            const level = Number(s?.level);
            if (!s?.name || Number.isNaN(level) || level < 0 || level > 100) {
              throw new Error('كل مهارة تحتاج اسماً ومستوى بين 0 و100');
            }
          }
        },
      },
    },
    order: { type: DataTypes.INTEGER, defaultValue: 0 },
  },
  { tableName: 'skills', indexes: [{ fields: ['order', 'createdAt'] }] }
);
Skill.prototype.toJSON = toJSON;

module.exports = Skill;
