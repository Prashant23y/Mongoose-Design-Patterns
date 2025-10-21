const Learner = require("../models/Learner");

exports.createLearner = async (req, res) => {
  try {
    const learner = new Learner(req.body);
    await learner.save();
    res.status(201).json(learner);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
