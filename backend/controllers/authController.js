const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/userModel');
const user_info = require('../models/userInfoModel');
const UserInfo = require('../models/userInfoModel');
require('dotenv').config();

const register = async (req, res) => {
    const { username, password, role} = req.body;

    try {
        //make sure valid role
        if (!['Student', 'Faculty', 'Librarian', 'Admin'].includes(role)) {
            return res.status(400).json({ message: 'Invalid role entered' });
        }

        //check if user already exists
        const existingUser = await User.findOne({ where: { username } });
        if (existingUser) {
            return res.status(409).json({ message: 'Username already taken. Please select a different username.' });
        }

        //hash password
        const hashed_password = await bcrypt.hash(password, 10);

        const approved = role === 'Student';

        const user = await User.create({
            username,
            password: hashed_password,
            role,
            approved
        });

        await UserInfo.create({
            id: user.id,
            role,
            approved,
            no_borrowed: 0
        });

        const message = approved 
            ? 'Registration Successful.' 
            : 'Approval from Admin/Librarian Pending. If faculty, meet the Librarian, else meet the Admin.';

        res.status(200).json({ message });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Something went wrong during registration' });
    }
};

const login = async (req, res) => {
    const { username, password } = req.body;
    const secret_key = process.env.JWT_TOKEN;

    try {
        //make sure user exists
        const user = await User.findOne({ where: { username } });
        if (!user) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        //compare against password in DB
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid username or password' });
        }

        if (!user.approved) {
            return res.status(403).json({ message: 'Approval pending.' });
        }

        //create token and store in cookie
        const token = jwt.sign(
            { id: user.id, role: user.role },
            secret_key,
            { expiresIn: '1h' }
        );

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 3600000,
            sameSite: 'Strict',
        });

        const user_object = jwt.verify(token, process.env.JWT_TOKEN);

        res.status(200).json({ message: 'Login successful', user_object});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Something went wrong during login' });
    }
};

//just to check if user logged in
const checkLogin = (req,res) => {
    res.status(200).json({user: req.user});
};

//get myInfo
const info = async(req,res) => {
    try{
        const user = req.user;
        const userinfo = await user_info.findOne({where: user.id});
        return res.json(userinfo);
    }catch(err)
    {
        console.log("Something went wrong");
    }
};

//update user personal info
const updateInfo = async(req,res) => {
    try{
        const user = req.user;
        await user_info.update({first_name: req.body.first_name, last_name: req.body.last_name, email: req.body.email}, {where: {id: user.id}});
        res.json({message: "Success"});
    }catch(err){
        console.log(err + "Bruv");
    }
}

const logout = (req, res) =>{
    res.clearCookie('token', { path: '/' });
    res.status(200).json({ message: 'Logged out successfully' });
}

module.exports = { register, login, checkLogin, info, updateInfo, logout };