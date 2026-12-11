
const express = require("express");
const router = express.Router();

const {
    getStats,
    getMessages,
    markAsRead,
    deleteMessage
} = require("../controllers/adminController");

const { protect } = require("../middleware/authMiddleware");

// All routes require admin authentication
router.use(protect);

// Dashboard Statistics
router.get("/stats", getStats);

// Messages
router.get("/messages", getMessages);
router.patch("/messages/:id/read", markAsRead);
router.delete("/messages/:id", deleteMessage);

module.exports = router;
