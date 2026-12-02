import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";

import { rateLimit } from "express-rate-limit";

import { env } from "./config/env.js";

import healthRoutes from "./routes/healthRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import homeworkRoutes from "./routes/homeworkRoutes.js";
import schoolClassRoutes from "./routes/schoolClassRoutes.js";
import submissionRoutes from "./routes/submissionRoutes.js";
import parentRoutes from "./routes/parentRoutes.js";

import errorMiddleware from "./middleware/errorMiddleware.js";

// Create Express application
const app = express();

// Trust Render's reverse proxy in production
if (env.nodeEnv === "production") {
  app.set("trust proxy", 1);
}

// Add security-related HTTP headers
app.use(helmet());

// Allow our React frontend to communicate with backend
app.use(
  cors({
    origin: env.clientUrl,
    credentials: true,
  }),
);

// Parse incoming JSON data
app.use(express.json());

// Read cookies sent by the browser
app.use(cookieParser());

// Limit excessive API requests
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", apiLimiter);

// Register health API
app.use("/api/health", healthRoutes);

// Authentication APIs
app.use("/api/auth", authRoutes);

app.use("/api/homework", homeworkRoutes);
app.use("/api/classes", schoolClassRoutes);
app.use("/api/submissions", submissionRoutes);
app.use("/api/parent", parentRoutes);

// Handle unknown API routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// Centralized error handling
app.use(errorMiddleware);

export default app;
