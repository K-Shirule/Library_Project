//users permissions as per their role
const { DataTypes } = require('sequelize');
const sequelize = require('../config');

const RolePermission = sequelize.define('RolePermission', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    resource: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    permission: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    limit: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
}, {
    tableName: 'role_permissions',
    timestamps: false,
});


module.exports = RolePermission;