const Student = require("../models/Student");
const Enrollment = require("../models/Enrollment");

exports.createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, {
      isActive: false,
    });
    await Enrollment.updateMany(
      { studentId: req.params.id },
      { isActive: false }
    );
    res
      .status(200)
      .json({ message: "Student and related enrollments deactivated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCoursesByStudent = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      studentId: req.params.id,
      isActive: true,
    }).populate({ path: "courseId", match: { isActive: true } });

    const activeCourses = enrollments
      .map((e) => e.courseId)
      .filter((c) => c !== null);
    res.json(activeCourses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
