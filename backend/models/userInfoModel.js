//user PII
const sequelize = require('../config');
const { DataTypes } = require('sequelize');

const UserInfo = sequelize.define('UserInfo', {
  id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
    defaultValue:"Student"
  },
  approved: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: 0
  },
  first_name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  last_name: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
    unique: false,
    validate: {
      isEmail: true,
    },
  },
  no_borrowed: {
    type: DataTypes.INTEGER,
    allowNull: true,
    defaultValue: 0, 
  }
}, {
  tableName: 'user_info',
  timestamps: false,
});

module.exports = UserInfo;
