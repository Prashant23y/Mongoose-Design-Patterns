const Session = require("../models/Session");
const Mentor = require("./models/Mentor");
const Learner = require("../models/Learner");

// POST /sessions - Create a session
exports.createSession = async (req, res) => {
  try {
    const { mentorId, learnerIds, topic, sessionTime } = req.body;

    const mentor = await Mentor.findById(mentorId);
    if (!mentor || !mentor.isActive) {
      return res.status(400).json({ message: "Mentor must be active" });
    }

    const session = new Session({ mentorId, learnerIds, topic, sessionTime });
    await session.save();
    res.status(201).json(session);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// GET /sessions/recent - Get the 5 most recent active sessions
exports.getRecentSessions = async (req, res) => {
  try {
    const sessions = await Session.find({ isActive: true })
      .sort({ sessionTime: -1 })
      .limit(5);
    res.status(200).json(sessions);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
