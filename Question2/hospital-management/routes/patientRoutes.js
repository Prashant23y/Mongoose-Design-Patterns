const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");

// POST /patients - Add a new patient
router.post("/patients", async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.status(201).json(patient);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
