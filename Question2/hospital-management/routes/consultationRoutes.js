const express = require("express");
const router = express.Router();
const Consultation = require("../models/Consultation");
const Doctor = require("../models/Doctor");
const Patient = require("../models/Patient");

// POST /consultations - Add a new consultation (only if both doctor and patient are active)
router.post("/consultations", async (req, res) => {
  try {
    const { doctorId, patientId } = req.body;

    const doctor = await Doctor.findOne({ _id: doctorId, isActive: true });
    const patient = await Patient.findOne({ _id: patientId, isActive: true });

    if (!doctor || !patient) {
      return res
        .status(400)
        .json({ message: "Both doctor and patient must be active" });
    }

    const consultation = new Consultation(req.body);
    await consultation.save();
    res.status(201).json(consultation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
