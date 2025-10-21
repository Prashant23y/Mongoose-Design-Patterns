const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const mentorSchema = new Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  isActive: { type: Boolean, default: true },
});

const Mentor = mongoose.model("Mentor", mentorSchema);
module.exports = Mentor;
