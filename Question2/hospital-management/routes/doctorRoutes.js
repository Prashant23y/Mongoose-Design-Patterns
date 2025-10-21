const express = require("express");
const router = express.Router();
const Doctor = require("../models/Doctor");

// POST /doctors - Add a new doctor
router.post("/doctors", async (req, res) => {
  try {
    const doctor = new Doctor(req.body);
    await doctor.save();
    res.status(201).json(doctor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
