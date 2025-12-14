const express = require('express');
const router = express.Router();  
const users = require('../controllers/usersController');
const authMiddleware = require("../../middlewares/authMiddleware");

router.put("/profile", authMiddleware, users.updateProfile);
router.put("/password", authMiddleware, users.updatePassword);
router.delete("/delete", authMiddleware, users.deleteUser);
 
module.exports = router;