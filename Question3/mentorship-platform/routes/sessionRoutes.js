const express = require("express");
const router = express.Router();
const sessionController = require("../controllers/sessionController");

// POST /sessions - Create a new session
router.post("/sessions", sessionController.createSession);

// GET /sessions/recent - Get the 5 most recent active sessions
router.get("/sessions/recent", sessionController.getRecentSessions);

module.exports = router;
