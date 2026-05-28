// server.js
import express from "express";
import courses from "./course.js";
const app = express();
const PORT = 3000;

// Route: GET /departments/:dept/courses
app.get("/departments/:dept/courses", (req, res) => {
  const { dept } = req.params;
  const { level, minCredits, maxCredits, semester, instructor } = req.query;
  // Implementing the filter logic
  // Hint: Use the filter method to filter the courses array based on the provided criteria

  if (minCredits && maxCredits && parseInt(minCredits) > parseInt(maxCredits)) {
    return res.status(400).json({
      error:
        "Invalid credit range: minCredits cannot be greater than maxCredits",
    });
  }

  // filter courses
  let results = courses.filter((course) => {
    // Match department
    if (course.department.toUpperCase() !== dept) {
      return false;
    }

    // Filter by level
    if (level && course.level.toLowerCase() !== level.toLowerCase()) {
      return false;
    }

    // Filter by minimun credits
    if (minCredits && course.credits < parseInt(minCredits)) {
      return false;
    }

    // Filter by maximum credits
    if (maxCredits && course.credits > parseInt(maxCredits)) {
      return false;
    }

    // Filter by semester
    if (semester && course.semester.toLowerCase() !== semester.toLowerCase()) {
      return false;
    }

    // Partial match instructor
    if (
      instructor &&
      !course.instructor.toLowerCase().includes(instructor.toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  // No matching courses
  if (results.length === 0) {
    return res.status(404).json({
      messsage: "No matching course found.",
      results: [],
      meta: {
        total: 0,
      },
    });
  }

  // Success response
  res.json({
    results,
    meta: {
      total: results.length,
    },
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
