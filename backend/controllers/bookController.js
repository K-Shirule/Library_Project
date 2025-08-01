const { Op, Sequelize} = require('sequelize');
const Book = require('../models/bookModel');
const path = require('path');
const BorrowedBooks = require('../models/borrowedBookModel');
const role_permissions = require('../models/RBAC');
const user_info = require('../models/userInfoModel');

// search books by title, author, or ISBN
const searchBooks = async (req, res) => {
    const { query } = req.query;
    try {
        const results = await Book.findAll({
            where: {
                [Op.or]: [
                    { title: { [Op.like]: `%${query}%` } },
                    { author: { [Op.like]: `%${query}%` } },
                    { ISBN: { [Op.like]: `%${query}%` } },
                ],
            },
        });

        if (results.length === 0) {
            return res.status(404).json({ message: 'No books found matching the query.' });
        }

        res.status(200).json(results);
    } catch (error) {
        console.error('Error searching books:', error);
        res.status(500).json({ message: 'An error occurred while searching for books.' });
    }
};

// get all books
const getAllBooks = async (req, res) => {
    try {
        const books = await Book.findAll();
        res.status(200).json(books);
    } catch (error) {
        console.error('Error fetching books:', error);
        res.status(500).json({ message: 'An error occurred while fetching books.' });
    }
};

//get individual book
const getBook = async (req,res) => {
    const {id} = req.query;
    try {
        const book = await Book.findByPk(id);
        if (book === null) {
            return res.status(404).json({ message: 'No book found matching the id.' });
        }

        res.status(200).json(book);
    } catch (error) {
        console.error('Error searching for the book:', error);
        res.status(500).json({ message: 'An error occurred while searching for book.' });
    }
};

//user's borrowed books
const getMyBooks = async (req, res) => {
    const id = req.user.id;
    try {
        const myBooks = await BorrowedBooks.findAll({
            where: {borrowed_by: id, status: "borrowed"},
            include: [
                {
                    model: Book,
                    attributes: ['title', 'author', 'image_path'],
                },
            ],
        });
        if (myBooks === null || myBooks.length === 0) {
            return res.status(404).json({ message: 'No books borrowed.' });
        }


        res.status(200).json(myBooks);
    } catch (error) {
        console.error('Error searching books:', error);
        res.status(500).json({ message: 'An error occurred while searching for books.' });
    }
}

const borrowBook = async (req,res) => {

    try{
        //check borrow limit
        const allowed_limit = (await role_permissions.findOne({where: {role : req.user.role}, attributes: ["limit"]})).limit;
        
        //since user info is only updated when user performs certain action apart from registration, create entry if non-existent
        const [user] = await user_info.findOrCreate({
            where: {id: req.user.id},
            defaults: { 
                no_borrowed: 0,
                id: req.user.id,
            },
        });

        if(allowed_limit <= user.no_borrowed)
            return res.status(403).json({message: "Borrow Limit reached."});
        
        //check book availabilty as safety measure
        const borrow_status = (await Book.findOne({where: {id: req.body.bookId}})).status;
        if(borrow_status === 'checked out')
            return res.status(403).json({message: "Book checked out, cannot borrow at this moment."});
        //create log entry of book checkout
        await BorrowedBooks.create({
            book_id: req.body.bookId,
            borrowed_by: req.user.id,
            borrowed_at: Sequelize.literal('CURRENT_TIMESTAMP'),
            due_at: Sequelize.literal('DATE_ADD(CURRENT_TIMESTAMP, INTERVAL 7 DAY)'),
            status: "borrowed",
        });
        
        //update main book table
        await Book.update({status: "checked out"}, {where: {id: req.body.bookId}});

        //update user's borrowed books
        await user_info.increment('no_borrowed', {
            by: 1,
            where: { id: req.user.id },
        });

        return res.status(200).json({message: "Book Borrowed, have fun reading!"});
    }
    catch(err){
        console.log("Error in book update" + err);
    }
};

const returnBook = async (req, res) => {
    try {
        //safety check
        const borrowedBook = await BorrowedBooks.findOne({
            where: { book_id: req.body.bookId, borrowed_by: req.user.id, status: 'borrowed' }
        });
        
        if (!borrowedBook) {
            return res.status(404).json({ message: 'You have not borrowed this book or it is already returned.' });
        }
        
        //update log entries
        await borrowedBook.update({ status: 'returned' });
        
        //update book to be available
        await Book.update({ status: 'available' }, {where: {id: req.body.bookId}});

        //update user_info table to decrement no. of books borrowed
        await user_info.decrement('no_borrowed', {
            by: 1,
            where: { id: req.user.id }
        });

        res.status(200).json({ message: 'Book returned successfully.' });
    } catch (err) {
        console.log("Error in returning book:", err);
        res.status(500).json({ message: 'An error occurred while returning the book.' });
    }
};

const newestBooks = async (req, res) => {
    //will show the latest 4 books that were created
    try {
        const newBooks = await Book.findAll({
          order: [['date_created', 'DESC']],
          limit: 4,
        });
    
        res.status(200).json(newBooks);
      } catch (err) {
        console.error("Error fetching latest books:", err);
        res.status(500).json({ message: "Failed to retrieve books." });
      }
};

const viewBook = async (req,res) => {
    try {
        //check if user logged in
        const user = req.user;
        if (!user) {
            return res.status(403).json({ message: 'Access denied. Please log in.' });
        }
        //check if the book is borrowed by requesting user
        const book = await BorrowedBooks.findOne({where: {book_id: req.body.bookid, status: "borrowed", borrowed_by: user.id}});

        if (!book) {
            return res.status(404).json({ message: 'Book inaccessible' });
        }

        const file = (await Book.findByPk(req.body.bookid)).file_path;
        const file_path = path.join(__dirname, '../book_files', file);
        
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', 'inline; filename="' + book.file_path + '"');
        // Send the PDF file as a response
        return res.sendFile(file_path);

    } catch (error) {
        console.error('Error viewing book:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

module.exports = {searchBooks, getAllBooks, getBook, getMyBooks, borrowBook, returnBook, newestBooks, viewBook};
