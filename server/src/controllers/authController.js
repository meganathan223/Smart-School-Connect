import * as authService from "../services/authService.js";

import { env } from "../config/env.js";

// Cookie settings shared by login and logout
function getCookieOptions() {
  return {
    httpOnly: true,

    // Allow cookies over HTTPS in production
    secure: env.nodeEnv === "production",

    // Local development and production cookie settings
    sameSite: env.nodeEnv === "production" ? "none" : "lax",

    path: "/",
  };
}

// Register a new student
export async function registerStudent(req, res, next) {
  try {
    // Call service to create student account
    const user = await authService.registerStudent(req.body);

    res.status(201).json({
      success: true,
      message: "Student registered successfully",

      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
}

// Login existing user
export async function loginUser(req, res, next) {
  try {
    // Verify credentials and generate JWT
    const { user, token } = await authService.loginUser(req.body);

    // Store JWT in an HttpOnly browser cookie
    res.cookie(env.cookieName, token, {
      ...getCookieOptions(),
      maxAge: 24 * 60 * 60 * 1000,
    });

    // Return user details without exposing JWT in JSON
    res.status(200).json({
      success: true,
      message: "Login successful",

      data: {
        user,
      },
    });
  } catch (error) {
    next(error);
  }
}

// Get currently logged-in user
export function getCurrentUser(req, res) {
  res.status(200).json({
    success: true,
    message: "User profile fetched successfully",

    data: {
      user: req.user,
    },
  });
}

// Logout user
export function logoutUser(req, res) {
  // Remove JWT cookie from browser
  res.clearCookie(env.cookieName, getCookieOptions());

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
}
