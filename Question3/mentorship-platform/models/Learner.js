const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const learnerSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  isActive: { type: Boolean, default: true },
});

const Learner = mongoose.model("Learner", learnerSchema);
module.exports = Learner;
