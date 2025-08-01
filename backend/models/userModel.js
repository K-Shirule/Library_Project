// user login info
const { DataTypes} = require('sequelize');
const sequelize = require('../config'); 

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    approved: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
    }
}, {
    tableName: 'users',
    timestamps: false
});

module.exports = User;
