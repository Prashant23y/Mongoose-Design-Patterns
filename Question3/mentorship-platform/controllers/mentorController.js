const Mentor = require("./models/Mentor");

exports.createMentor = async (req, res) => {
  try {
    const mentor = new Mentor(req.body);
    await mentor.save();
    res.status(201).json(mentor);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
exports.softDeleteMentor = async (req, res) => {
  try {
    const mentor = await Mentor.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!mentor) {
      return res.status(404).json({ message: "Mentor not found" });
    }

    await Session.updateMany(
      { mentorId: req.params.id, sessionTime: { $gte: new Date() } },
      { isActive: false }
    );

    res
      .status(200)
      .json({ message: "Mentor soft deleted and sessions updated" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
