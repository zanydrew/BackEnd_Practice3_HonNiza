import express from "express";

import courses from "./courses.js";
import logger from "./logger.js";
import validateQuery from "./validateQuery.js";
import auth from "./auth.js";

const app = express();

const PORT = 3000;

// GLOBAL middleware
app.use(logger);

// Route
app.get("/departments/:dept/courses", validateQuery, auth, (req, res) => {
  const { dept } = req.params;

  const { level, minCredits, maxCredits, semester, instructor } = req.query;

  let results = courses.filter((course) => {
    // Department
    if (course.department.toUpperCase() !== dept.toUpperCase()) {
      return false;
    }

    // Level
    if (level && course.level.toLowerCase() !== level.toLowerCase()) {
      return false;
    }

    // Min credits
    if (minCredits && course.credits < parseInt(minCredits)) {
      return false;
    }

    // Max credits
    if (maxCredits && course.credits > parseInt(maxCredits)) {
      return false;
    }

    // Semester
    if (semester && course.semester.toLowerCase() !== semester.toLowerCase()) {
      return false;
    }

    // Instructor partial match
    if (
      instructor &&
      !course.instructor.toLowerCase().includes(instructor.toLowerCase())
    ) {
      return false;
    }

    return true;
  });

  // No results
  if (results.length === 0) {
    return res.status(404).json({
      message: "No matching courses found",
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
  console.log(`Server running on http://localhost:${PORT}`);
});
