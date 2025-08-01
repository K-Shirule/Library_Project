const multer = require('multer');
const Book = require('../models/bookModel');
const path = require('path');
const fs = require('fs');
const { returnBook } = require('./bookController');
const BorrowedBooks = require('../models/borrowedBookModel');
const user_info = require('../models/userInfoModel');

//store files into the server/local computer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        let uploadPath;
        if (file.mimetype.startsWith("image/")) {
            uploadPath = path.join(__dirname, "../../frontend/public/book_pics");
        } else if (file.mimetype === "application/pdf") {
            uploadPath = path.join(__dirname, "../book_files");
        }
        console.log(uploadPath);
        cb(null, uploadPath);
    },
    filename: (req, file, cb) => {
        const fileName = file.originalname.replace(/\s+/g, '_');
        cb(null, fileName);
    }
});

//get the filename/file safety checks
const upload = multer({
    storage,
    fileFilter: (req, file, cb) => {
        const allowedFileTypes = /jpeg|jpg|png|pdf/;
        const isAllowed = allowedFileTypes.test(file.mimetype) &&
            allowedFileTypes.test(file.originalname.toLowerCase());
        isAllowed ? cb(null, true) : cb(new Error("Invalid file type"));
    },
}).fields([{ name: "image" }, { name: "pdf" }]);

const addBook = async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            return res.status(400).json({ message: err.message });
        }
        try {
            const { title, author, isbn, genre, description } = req.body;

            const imagePath = "../book_pics/" + (req.files.image ? req.files.image[0].filename : "default.png");
            const pdfPath = req.files.pdf ? req.files.pdf[0].filename : null;

            if (pdfPath === null || pdfPath === '')
                return res.status(400).json({ message: "Have to Insert Pdf File" });

            try {
                await Book.create({
                    title,
                    author,
                    ISBN: isbn,
                    status: "available",
                    image_path: imagePath,
                    genre,
                    description,
                    file_path: pdfPath,
                });
            }
            catch (err) {
                console.log(err);
            }

            res.status(201).json({ message: "Book added successfully!" });
        } catch (err) {
            res.status(500).json({ err });
        }
    });
};

const deleteBook = async (req, res) => {
    const bookId = req.body.bookId;
    
    const book = await Book.findByPk(bookId);
    
    const pdfPath = path.join(__dirname, '../book_files', book.file_path);
    const imagePath = path.join(__dirname, '../../frontend/public/book_pics', book.image_path);

    //delete the pdf and image files from the server
    fs.unlink(pdfPath, (err) => {
        if (err) {
            console.log('Error deleting PDF file:', err);
        }
    });

    fs.unlink(imagePath, (err) => {
        if (err) {
            console.log('Error deleting image file:', err);
        }
    });

    // update the database
    const borrowed_book = await BorrowedBooks.findByPk(bookId);
    await user_info.decrement('no_borrowed', {
        by: 1,
        where: { id: borrowed_book.borrowed_by }
    });
    await BorrowedBooks.update({status: "returned"}, {where: {book_id: bookId}});
    await Book.destroy({ where: {id: bookId}});

    //return statement
    res.status(200).json({ message: 'Book deleted successfully' });
};


module.exports = { addBook, deleteBook };