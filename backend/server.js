const express = require("express");
const cors = require("cors");
const fs = require("fs");
const Student = require("./models/Student");

const app = express();
app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());

const DATA_FILE = "./data.json";

// Helpers
const readData = () => JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
const writeData = (data) => fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));

// Test route
app.get("/", (req, res) => res.send("✅ Student Platform Backend is running"));

// Get all students
app.get("/api/students", (req, res) => {
  const data = readData();
  res.json(data.students);
});

// Get single student
app.get("/api/students/:id", (req, res) => {
  const data = readData();
  const student = data.students.find(s => s._id === req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

// Add new student
app.post("/api/students", (req, res) => {
  const data = readData();
  const student = new Student(req.body);
  data.students.push(student);
  writeData(data);
  res.json(student);
});

// Scan QR / mark attendance
app.post("/api/scan/:id", (req, res) => {
  const data = readData();
  const student = data.students.find(s => s._id === req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });

  student.sessionsDone += 1;
  student.remainingFees -= student.totalFees / student.sessionsTotal;
  if (student.remainingFees < 0) student.remainingFees = 0;

  writeData(data);
  res.json({ student });
});

// Update remaining fees / payment
app.patch("/api/students/:id/payment", (req, res) => {
  const data = readData();
  const student = data.students.find(s => s._id === req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });

  if (req.body.remainingFees !== undefined) {
    student.remainingFees = Number(req.body.remainingFees);
  }

  writeData(data);
  res.json(student);
});

app.listen(5000, () => console.log("Backend running on port 5000 ✅"));
