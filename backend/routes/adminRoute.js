const express = require('express');
const {getUsers, approveUser, deleteUser} = require('../controllers/adminController');
const {verifyToken, verifyPermission} = require('../middleware');

const router = express.Router();

router.get("/getUsers", verifyToken, verifyPermission("Users", "View"), getUsers);
router.post("/approveUser", verifyToken, verifyPermission("Users", "Approve"), approveUser);
router.post("/deleteUser", verifyToken, verifyPermission("Users", "Delete"), deleteUser);

module.exports = router;