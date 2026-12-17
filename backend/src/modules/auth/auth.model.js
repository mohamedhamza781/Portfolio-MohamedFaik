const bcrypt = require('bcryptjs');
const { sequelize } = require('../../shared/config/db');
const { DataTypes } = require('../../shared/utils/model');

const Admin = sequelize.define(
  'Admin',
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    username: { type: DataTypes.TEXT, allowNull: false, unique: true, set(v) { this.setDataValue('username', String(v ?? '').trim()); } },
    email: { type: DataTypes.TEXT, set(v) { this.setDataValue('email', v ? String(v).trim().toLowerCase() : v); } },
    password: {
      type: DataTypes.TEXT,
      allowNull: false,
      validate: { len: { args: [6, 200], msg: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' } },
    },
  },
  {
    tableName: 'admins',
    // never leak the hash unless explicitly asked for (login / change-password)
    defaultScope: { attributes: { exclude: ['password'] } },
    scopes: { withPassword: { attributes: { include: ['password'] } } },
  }
);

const hash = async (admin) => {
  if (admin.changed('password')) admin.password = await bcrypt.hash(admin.password, 10);
};
Admin.beforeCreate(hash);
Admin.beforeUpdate(hash);

Admin.prototype.matchPassword = function matchPassword(entered) {
  return bcrypt.compare(entered, this.password);
};

module.exports = Admin;
