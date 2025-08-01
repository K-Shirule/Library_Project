//book log and also track of borrowed books
const { DataTypes } = require('sequelize');
const sequelize = require('../config');
const Book = require('./bookModel');  

const BorrowedBooks = sequelize.define('BorrowedBooks', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  book_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  borrowed_by: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  borrowed_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
  },
  due_at: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  status: {
    type: DataTypes.ENUM('borrowed', 'returned', 'overdue'),
    allowNull: false,
    defaultValue: 'borrowed',
  },
}, {
  tableName: 'borrowed_books',
  timestamps: false,
});

BorrowedBooks.belongsTo(Book, { foreignKey: 'book_id' });

module.exports = BorrowedBooks;
