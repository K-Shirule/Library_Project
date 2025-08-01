//books in the library
const { DataTypes } = require('sequelize');
const sequelize = require('../config');

const Book = sequelize.define('Book', {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  author: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  isbn: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('available', 'checked out'),
    allowNull: false,
    defaultValue: 'available',
  },
  image_path: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  date_created: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
  genre: {
    type: DataTypes.STRING,
    defaultValue: null,
  },
  description: {
    type: DataTypes.TEXT,
    defaultValue: null,
  },
  file_path: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'books',
  timestamps: false,
});

module.exports = Book;
