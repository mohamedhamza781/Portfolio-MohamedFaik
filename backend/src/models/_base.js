const { DataTypes } = require('sequelize');

// Common columns: UUID primary key + timestamps.
const base = () => ({
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
});

// The React admin dashboard was written against Mongo and relies on `_id`,
// so every model serialises `id` as both `id` and `_id`.
function toJSON() {
  const values = { ...this.get({ plain: true }) };
  values._id = values.id;
  return values;
}

const notEmpty = { notEmpty: { msg: 'حقل مطلوب فارغ' } };

module.exports = { base, toJSON, notEmpty, DataTypes };
