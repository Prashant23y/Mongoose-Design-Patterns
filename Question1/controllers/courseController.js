const Course = require("../models/Course");
const Enrollment = require("../models/Enrollment");

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    await Course.findByIdAndUpdate(req.params.id, { isActive: false });
    await Enrollment.updateMany(
      { courseId: req.params.id },
      { isActive: false }
    );
    res
      .status(200)
      .json({ message: "Course and related enrollments deactivated" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStudentsByCourse = async (req, res) => {
  try {
    const enrollments = await Enrollment.find({
      courseId: req.params.id,
      isActive: true,
    }).populate({ path: "studentId", match: { isActive: true } });

    const activeStudents = enrollments
      .map((e) => e.studentId)
      .filter((s) => s !== null);
    res.json(activeStudents);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
