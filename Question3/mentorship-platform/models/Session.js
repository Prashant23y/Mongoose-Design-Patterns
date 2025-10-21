const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const sessionSchema = new Schema({
  mentorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Mentor",
    required: true,
  },
  learnerIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Learner" }],
  topic: { type: String, required: true },
  sessionTime: { type: Date, required: true },
  feedback: { type: String },
  attendance: [
    {
      learnerId: { type: mongoose.Schema.Types.ObjectId, ref: "Learner" },
      status: {
        type: String,
        enum: ["attended", "cancelled"],
        default: "attended",
      },
    },
  ],
  isArchived: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
});

const Session = mongoose.model("Session", sessionSchema);
module.exports = Session;
