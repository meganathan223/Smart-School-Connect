import jwt from "jsonwebtoken";

import { env } from "../config/env.js";

import * as authService from "../services/authService.js";


// Check whether the user is authenticated
export async function requireAuth(req, res, next) {
  try {

    // Read JWT from the browser cookie
    const token = req.cookies?.[env.cookieName];

    // Check whether cookie exists
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Please login to continue",
      });
    }

    // Verify JWT using our secret key
    const decoded = jwt.verify(token, env.jwtSecret);

    // Find the latest user information in MongoDB
    const user = await authService.getCurrentUser(
      decoded.userId
    );

    // Attach user information to request
    req.user = user;

    // Allow request to continue
    next();

  } catch (error) {

    // Handle invalid or expired JWT
    if (
      error.name === "JsonWebTokenError" ||
      error.name === "TokenExpiredError" ||
      error.name === "NotBeforeError"
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired authentication token",
      });
    }

    // Pass other errors to centralized error middleware
    next(error);
  }
}