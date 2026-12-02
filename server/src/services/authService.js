import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import * as userRepository from "../repositories/userRepository.js";

import { env } from "../config/env.js";

import AppError from "../utils/AppError.js";

// Return only safe user information
function toPublicUser(user) {
  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
  };
}

export async function registerStudent({ name, email, password }) {
  // Normalize email
  const normalizedEmail = email.trim().toLowerCase();

  // Check whether email already exists
  const existingUser = await userRepository.findByEmail(normalizedEmail);

  if (existingUser) {
    throw new AppError("Email already registered", 409);
  }

  // Hash password before saving
  const hashedPassword = await bcrypt.hash(password, 12);

  try {
    // Create student account in MongoDB
    const user = await userRepository.createUser({
      name,
      email: normalizedEmail,
      password: hashedPassword,
      role: "student",
    });

    // Return safe user information
    return toPublicUser(user);
  } catch (error) {
    // Handle duplicate email if simultaneous requests occur
    if (error.code === 11000) {
      throw new AppError("Email already registered", 409);
    }

    throw error;
  }
}

export async function loginUser({ email, password }) {
  const normalizedEmail = email.trim().toLowerCase();

  // Find user including password hash
  const user = await userRepository.findByEmailWithPassword(normalizedEmail);

  // Check whether user exists and account is active
  if (!user || !user.isActive) {
    throw new AppError("Invalid email or password", 401);
  }

  // Compare entered password with stored hash
  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }

  // Check JWT secret configuration
  if (!env.jwtSecret) {
    throw new Error("JWT_SECRET is missing in .env");
  }

  // Generate JWT token
  const token = jwt.sign(
    {
      userId: user._id.toString(),
    },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn,
    },
  );

  // Return user profile and token to controller
  return {
    user: toPublicUser(user),
    token,
  };
}

// Get current logged-in user
export async function getCurrentUser(userId) {
  // Find user using MongoDB ID
  const user = await userRepository.findById(userId);

  if (!user || !user.isActive) {
    throw new AppError("User not found or account inactive", 401);
  }

  return toPublicUser(user);
}
