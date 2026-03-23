const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json()); // IMPORTANT

// =====================
// DATA
// =====================
let systemStatus = "Running";

let logs = [
  { id: 1, message: "AI started" },
  { id: 2, message: "User request processed" },
  { id: 3, message: "System running" }
];

// =====================
// LOGS API
// =====================
app.get("/logs", (req, res) => {
  res.json(logs);
});

// =====================
// STATUS APIs
// =====================
app.get("/status", (req, res) => {
  res.json({ status: systemStatus });
});

app.post("/status", (req, res) => {
  systemStatus = (systemStatus === "Running") ? "Stopped" : "Running";

  logs.push({
    id: logs.length + 1,
    message: `System ${systemStatus}`
  });

  res.json({ status: systemStatus });
});

// =====================
// LOGIN API
// =====================
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});

// =====================
// START SERVER
// =====================
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});