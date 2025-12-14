const express = require("express");
const router = express.Router();

const authRoutes = require("./authRoutes");
const userRoutes = require("./userRoutes");
const filterRoutes = require("./filterRoutes");

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/", filterRoutes);

module.exports = router;