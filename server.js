require("dotenv").config();
const express = require("express");
const mysql = require("mysql2/promise");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

let pool;
if (process.env.DB_HOST && process.env.DB_USER && process.env.DB_NAME) {
  pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 5,
    queueLimit: 0
  });
}

app.get("/api/health", async (_req, res) => {
  let database = "not configured";
  if (pool) {
    try {
      await pool.query("SELECT 1");
      database = "connected";
    } catch {
      database = "disconnected";
    }
  }
  res.json({ status: "ok", database });
});

app.post("/api/contact", async (req, res) => {
  const { name, email, subject = "", message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Please fill in your name, email and message." });
  }
  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanSubject = String(subject).trim();
  const cleanMessage = String(message).trim();

  if (cleanName.length > 100 || cleanEmail.length > 150 || cleanSubject.length > 180 || cleanMessage.length > 5000) {
    return res.status(400).json({ success: false, message: "One or more fields are too long." });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({ success: false, message: "Please enter a valid email address." });
  }
  if (!pool) {
    return res.status(503).json({ success: false, message: "The contact database is not configured yet. Please use the GitHub link to connect." });
  }
  try {
    await pool.execute(
      "INSERT INTO contact_messages (name, email, subject, message) VALUES (?, ?, ?, ?)",
      [cleanName, cleanEmail, cleanSubject || null, cleanMessage]
    );
    res.status(201).json({ success: true, message: "Thank you! Your message has been saved successfully." });
  } catch (error) {
    console.error("Contact form error:", error.message);
    res.status(500).json({ success: false, message: "Sorry, your message could not be saved. Please try again later." });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Portfolio running at http://localhost:${PORT}`);
});