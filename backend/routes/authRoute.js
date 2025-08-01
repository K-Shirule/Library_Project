const express = require("express");
const {register, login, checkLogin, info, updateInfo, logout} = require("../controllers/authController");
const {verifyToken} = require("../middleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/checkLogin", verifyToken, checkLogin);
router.get("/myInfo", verifyToken, info);
router.put("/updateMyInfo", verifyToken, updateInfo);
router.get("/logout", logout)

module.exports = router;