const connectToMongo = require("./Database/db");
const express = require("express");
const app = express();
const path = require("path");
const cors = require("cors");
const port = process.env.PORT || 4000;

// CORS configuration - MUST be before routes
// Nuclear test: allow everything first to verify CORS is the issue
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(express.json()); //to convert request data to json

// Connect to MongoDB
connectToMongo();

app.get("/", (req, res) => {
  res.send("Hello 👋 I am Working Fine 🚀");
});

// Test endpoint to verify CORS headers
app.get("/test-cors", (req, res) => {
  res.json({ message: "CORS test successful", origin: req.headers.origin });
});

app.use("/media", express.static(path.join(__dirname, "media")));

app.use("/api/admin", require("./routes/details/admin-details.route"));
app.use("/api/faculty", require("./routes/details/faculty-details.route"));
app.use("/api/student", require("./routes/details/student-details.route"));

app.use("/api/branch", require("./routes/branch.route"));
app.use("/api/subject", require("./routes/subject.route"));
app.use("/api/notice", require("./routes/notice.route"));
app.use("/api/timetable", require("./routes/timetable.route"));
app.use("/api/material", require("./routes/material.route"));
app.use("/api/exam", require("./routes/exam.route"));
app.use("/api/marks", require("./routes/marks.route"));

// New API routes
app.use("/api/system", require("./routes/system.route"));
app.use("/api/assignments", require("./routes/assignment.route"));
app.use("/api/attendance", require("./routes/attendance.route"));
app.use("/api/grades", require("./routes/grade.route"));
app.use("/api/activities", require("./routes/activity.route"));
app.use("/api/resources", require("./routes/library.route"));
app.use("/api/students", require("./routes/student.route"));
app.use("/api/journals", require("./routes/journalRoutes"));

// Test endpoint for journal API
app.get("/api/journals/test", (req, res) => {
  res.json({ message: "Journal API is working", timestamp: new Date() });
});

app.listen(port, () => {
  console.log(`Server Listening On http://localhost:${port}`);
});
