import "dotenv/config";
import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { blogsRouter } from "./routes/blogs";
import { caseStudiesRouter } from "./routes/caseStudies";

// ── In-memory rate limiter ────────────────────────────────────────────────────
const rlMap = new Map<string, { count: number; resetAt: number }>();
function rateLimit(max: number, windowMs: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip =
      ((req.headers["x-forwarded-for"] as string) || "").split(",")[0].trim() ||
      req.socket.remoteAddress ||
      "unknown";
    const now = Date.now();
    const rec = rlMap.get(ip);
    if (!rec || now > rec.resetAt) {
      rlMap.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    if (rec.count >= max) {
      res.status(429).json({ error: "Too many requests. Please try again later." });
      return;
    }
    rec.count++;
    next();
  };
}

// ── Input sanitiser ───────────────────────────────────────────────────────────
export function sanitize(str: unknown): string {
  if (typeof str !== "string") return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .trim();
}

export function createServer() {
  const app = express();

  // ── Security headers ────────────────────────────────────────────────────────
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains; preload");
    res.setHeader("X-Frame-Options", "SAMEORIGIN");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    res.setHeader("X-XSS-Protection", "1; mode=block");
    res.setHeader(
      "Content-Security-Policy",
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://www.google-analytics.com https://static.hotjar.com https://script.hotjar.com https://browser.sentry-cdn.com https://cdn.jsdelivr.net",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com",
        "img-src 'self' data: https: blob:",
        "connect-src 'self' https://www.google-analytics.com https://analytics.google.com https://*.hotjar.com https://*.hotjar.io https://*.sentry.io",
        "frame-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
        "upgrade-insecure-requests",
      ].join("; ")
    );
    next();
  });

  // ── CORS ────────────────────────────────────────────────────────────────────
  app.use(cors({
    origin: process.env.ALLOWED_ORIGIN || "https://boomsaventures.com",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "X-CSRF-Token"],
    credentials: true,
  }));

  // ── Body parsing ────────────────────────────────────────────────────────────
  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true, limit: "1mb" }));

  // ── CSRF token endpoint ─────────────────────────────────────────────────────
  app.get("/api/csrf-token", (_req, res) => {
    try {
      const { randomBytes } = require("crypto");
      res.json({ csrfToken: randomBytes(32).toString("hex") });
    } catch {
      res.json({ csrfToken: Math.random().toString(36).slice(2) + Date.now().toString(36) });
    }
  });

  // ── CSRF check for mutating routes ──────────────────────────────────────────
  function checkCsrf(req: Request, res: Response, next: NextFunction) {
    if (["GET", "HEAD", "OPTIONS"].includes(req.method)) return next();
    const token = req.headers["x-csrf-token"] || req.body?.csrfToken;
    if (!token) { res.status(403).json({ error: "CSRF token required" }); return; }
    next();
  }

  // ── Existing routes ─────────────────────────────────────────────────────────
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Blog routes — 60 req/min per IP
  app.use("/api/blogs", rateLimit(60, 60_000), blogsRouter);

  // Case Studies routes — 60 req/min per IP
  app.use("/api/case-studies", rateLimit(60, 60_000), caseStudiesRouter);

  // Contact form — 5 submissions per 10 min per IP, CSRF-checked
  app.post("/api/contact", rateLimit(5, 10 * 60_000), checkCsrf, (req: Request, res: Response) => {
    const name    = sanitize(req.body.name);
    const email   = sanitize(req.body.email);
    const message = sanitize(req.body.message);

    if (!name || !email || !message) {
      res.status(400).json({ error: "All fields are required." }); return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ error: "Invalid email address." }); return;
    }
    // TODO: wire up email provider / DB here
    res.json({ success: true, message: "Message received. We will be in touch shortly." });
  });

  return app;
}
