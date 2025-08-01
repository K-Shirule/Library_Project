const express = require('express');
const { searchBooks, getAllBooks, getBook, getMyBooks, borrowBook, returnBook, newestBooks, viewBook} = require('../controllers/bookController');
const {verifyToken, verifyPermission} = require('../middleware');

const router = express.Router();

// Route for searching books
router.get('/search', searchBooks);
// Route for retrieving all books
router.get('/', getAllBooks);
//Route for each book
router.get('/book', getBook);
//Route for myBooks
router.get('/myBooks', verifyToken, getMyBooks);
//Route for borrwing a book
router.post('/borrowBook', verifyToken, verifyPermission("Books","Borrow"), borrowBook);
//Route for returning books
router.post('/returnBook', verifyToken, returnBook);
//Route for getting the latest, newest, and hottest books ;)
router.get("/newestBooks", newestBooks);
//Route to read the book
router.post("/viewBook", verifyToken, viewBook);

module.exports = router;
