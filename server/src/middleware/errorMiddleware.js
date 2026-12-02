import { env } from "../config/env.js";

// Handle errors from routes, controllers and services
function errorMiddleware(error, req, res, next) {
  // Check if response has already been sent
  if (res.headersSent) {
    return next(error);
  }

  // Get error status code
  const statusCode = error.statusCode || 500;

  // Show errors during development
  if (env.nodeEnv !== "production") {
    console.error(error);
  }

  // Send consistent error response
  res.status(statusCode).json({
    success: false,

    message:
      statusCode === 500 && env.nodeEnv === "production"
        ? "Internal server error"
        : error.message,
  });
}

export default errorMiddleware;
