const express = require("express");
const router = express.Router();
const mentorController = require("../controllers/mentorController");

// POST /mentors - Add a new mentor
router.post("/mentors", mentorController.createMentor);

module.exports = router;
