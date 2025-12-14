const express = require("express");
const router = express.Router();
const filterController = require("../controllers/filterController");
const authMiddleware = require("../../middlewares/authMiddleware");

router.get("/filter", authMiddleware,filterController.filter);

module.exports = router;