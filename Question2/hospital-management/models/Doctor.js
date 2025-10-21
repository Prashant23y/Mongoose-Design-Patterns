const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const doctorSchema = new Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  isActive: { type: Boolean, default: true },
});

const Doctor = mongoose.model("Doctor", doctorSchema);
module.exports = Doctor;
