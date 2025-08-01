const { Op } = require('sequelize');
const user_info = require('../models/userInfoModel');
const User = require('../models/userModel');
const UserInfo = require('../models/userInfoModel');
const BorrowedBooks = require('../models/borrowedBookModel');
const Book = require('../models/bookModel');

const getUsers = async(req,res) =>{
    try {
        const users = await user_info.findAll({
            where: {
                id: { [Op.ne]: req.user.id }, //exclude current user
            },
        });
        return res.json({ users });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Something went wrong while fetching users." });
    }
};

const approveUser = async(req, res) => {
    
    try{
        if(req.body.action === "approve")
            {
                await User.update({approved: "true"}, {where: {id: req.body.userId}});
                await UserInfo.update({approved: "true"}, {where: {id: req.body.userId}});
            }
            else{
                await User.destroy({where: {id: req.body.userId}});
                await UserInfo.destroy({where: {id: req.body.userId}});
            }
            res.json("Success");
    }
    catch(err){
        console.log(err);
    }

};

const deleteUser = async(req, res)=>{
    
    const user = await User.findByPk(req.body.userId);
    if(!user)
        return res.status(404).json({message: "User doesn't exist"});
    try{
        console.log("here");
        const borrowedBooks = await BorrowedBooks.findAll({
            where: { borrowed_by: req.body.userId, status: 'borrowed' },
        });

        for (const borrowedBook of borrowedBooks) {
            await BorrowedBooks.update(
                { status: 'returned' },
                { where: { book_id: borrowedBook.book_id } }
            );
            await Book.update(
                { status: 'available' },
                { where: { id: borrowedBook.book_id } }
            );
        }

        await User.destroy({where: {id: req.body.userId}});
        await UserInfo.destroy({where: {id: req.body.userId}});
        
        return res.json({message:"Deleted user"})
    }
    catch(err){
        console.log(err);
        return res.json({message: "Something went wrong bro"});
        
    }
};

module.exports = {getUsers, approveUser, deleteUser};