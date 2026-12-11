const express = require("express");
const { getAssistantStatus, answerAssistant } = require("../controllers/assistantController");

const router = express.Router();

router.get("/status", getAssistantStatus);
router.post("/", answerAssistant);

module.exports = router;
