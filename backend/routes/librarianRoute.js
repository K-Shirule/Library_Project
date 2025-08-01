const express = require('express');
const {verifyToken, verifyPermission} = require('../middleware');
const {addBook, deleteBook} = require('../controllers/librarianController');

const router = express.Router();

router.post("/addBook", verifyToken, verifyPermission("Books", "Add"), addBook);
router.post("/deleteBook", verifyToken, verifyPermission("Books", "Remove"), deleteBook);
//router.put("/updateBook", verifyToken, verifyPermission("Book", "Update"), updateBook);

module.exports = router;