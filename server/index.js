import "dotenv/config";
import cors from "cors";
import express from "express";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";
import nodemailer from "nodemailer";
import process from "node:process";

const requiredEnvironment = [
  "SMTP_HOST",
  "SMTP_USER",
  "SMTP_PASS",
  "CONTACT_EMAIL",
];
const missingEnvironment = requiredEnvironment.filter((key) => !process.env[key]);

if (missingEnvironment.length > 0) {
  throw new Error(`Missing required environment variables: ${missingEnvironment.join(", ")}`);
}

const smtpPort = Number(process.env.SMTP_PORT || 587);
if (!Number.isInteger(smtpPort) || smtpPort < 1 || smtpPort > 65535) {
  throw new Error("SMTP_PORT must be a valid port number.");
}

const allowedOrigins = (process.env.CLIENT_ORIGIN || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const app = express();
const port = Number(process.env.PORT || 3001);

app.disable("x-powered-by");
if (process.env.TRUST_PROXY === "1") {
  app.set("trust proxy", 1);
}
app.use(helmet());
app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
      return;
    }

    callback(new Error("Origin is not allowed."));
  },
  methods: ["POST"],
  allowedHeaders: ["Content-Type"],
}));
app.use(express.json({ limit: "10kb" }));

const contactRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many messages sent. Please try again later." },
});

const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#039;");

app.post("/api/contact", contactRateLimit, async (request, response) => {
  const { name, email, message } = request.body ?? {};

  if (
    typeof name !== "string"
    || typeof email !== "string"
    || typeof message !== "string"
  ) {
    return response.status(400).json({ error: "Please provide your name, email, and message." });
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName || trimmedName.length > 100) {
    return response.status(400).json({ error: "Name must be between 1 and 100 characters." });
  }

  if (
    trimmedEmail.length > 254
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
  ) {
    return response.status(400).json({ error: "Please enter a valid email address." });
  }

  if (!trimmedMessage || trimmedMessage.length > 5000) {
    return response.status(400).json({ error: "Message must be between 1 and 5000 characters." });
  }

  const safeName = escapeHtml(trimmedName);
  const safeMessage = escapeHtml(trimmedMessage);

  try {
    await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to: process.env.CONTACT_EMAIL,
      replyTo: trimmedEmail,
      subject: "New portfolio contact message",
      text: `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`,
      html: `<p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${escapeHtml(trimmedEmail)}</p><p><strong>Message:</strong></p><p>${safeMessage.replaceAll("\n", "<br>")}</p>`,
    });

    return response.status(200).json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("Contact email delivery failed:", error);
    return response.status(500).json({ error: "Unable to send your message right now. Please try again later." });
  }
});

app.use((error, _request, response, next) => {
  if (response.headersSent) {
    return next(error);
  }

  if (error instanceof SyntaxError && "body" in error) {
    return response.status(400).json({ error: "Request body must be valid JSON." });
  }

  if (error.type === "entity.too.large") {
    return response.status(413).json({ error: "Request body is too large." });
  }

  if (error.message === "Origin is not allowed.") {
    return response.status(403).json({ error: "This website is not allowed to use the contact service." });
  }

  console.error("Contact API request failed:", error);
  return response.status(500).json({ error: "An unexpected error occurred. Please try again later." });
});

app.listen(port, () => {
  console.log(`Contact API listening on port ${port}`);
});
