require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL;
const CONTACT_FORM_TOKEN = process.env.CONTACT_FORM_TOKEN;

app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    contactStorage:
      GOOGLE_SCRIPT_URL && CONTACT_FORM_TOKEN ? "google_sheets_configured" : "not_configured",
  });
});

app.post("/api/contact", async (req, res) => {
  const { name, email, subject = "", message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      message: "Please fill in your name, email and message.",
    });
  }

  const cleanName = String(name).trim();
  const cleanEmail = String(email).trim();
  const cleanSubject = String(subject).trim();
  const cleanMessage = String(message).trim();

  if (
    cleanName.length > 100 ||
    cleanEmail.length > 150 ||
    cleanSubject.length > 180 ||
    cleanMessage.length > 5000
  ) {
    return res.status(400).json({
      success: false,
      message: "One or more fields are too long.",
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return res.status(400).json({
      success: false,
      message: "Please enter a valid email address.",
    });
  }

  if (!GOOGLE_SCRIPT_URL || !CONTACT_FORM_TOKEN) {
    return res.status(503).json({
      success: false,
      message: "Contact form storage is not configured yet.",
    });
  }

  try {
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: cleanName,
        email: cleanEmail,
        subject: cleanSubject,
        message: cleanMessage,
        token: CONTACT_FORM_TOKEN,
      }),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Google Sheets submission failed.");
    }

    return res.status(201).json({
      success: true,
      message: "Thank you! Your message has been received.",
    });
  } catch (error) {
    console.error("Contact form error:", error.message);

    return res.status(502).json({
      success: false,
      message: "Sorry, your message could not be saved. Please try again later.",
    });
  }
});

app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Portfolio running at http://localhost:${PORT}`);
});
