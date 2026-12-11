
const express = require("express");
const router = express.Router();

const {
    login,
    getMe
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

// Admin Login
router.post("/login", login);

// Get Logged-in Admin
router.get("/me", protect, getMe);

module.exports = router;
