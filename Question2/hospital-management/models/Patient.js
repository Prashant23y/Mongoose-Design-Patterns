const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const patientSchema = new Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  isActive: { type: Boolean, default: true },
});

const Patient = mongoose.model("Patient", patientSchema);
module.exports = Patient;
