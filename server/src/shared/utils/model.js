const { DataTypes } = require('sequelize');

const base = () => ({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
});

function toJSON() {
  const values = { ...this.get({ plain: true }) };
  values._id = values.id;
  return values;
}

const notEmpty = { notEmpty: { msg: 'حقل مطلوب فارغ' } };

module.exports = { base, toJSON, notEmpty, DataTypes };
