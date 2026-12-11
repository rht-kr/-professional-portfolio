
const express = require("express");
const router = express.Router();

const { createMessage } = require("../controllers/contactController");

// Public Contact Form API
router.post("/", createMessage);

module.exports = router;
