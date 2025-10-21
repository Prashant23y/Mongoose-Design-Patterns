const express = require("express");
const router = express.Router();
const learnerController = require("../controllers/learnerController");

// POST /learners - Add a new learner
router.post("/learners", learnerController.createLearner);

module.exports = router;
