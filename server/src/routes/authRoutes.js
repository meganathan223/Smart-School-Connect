import { Router } from "express";

import validateBody from "../middleware/validateMiddleware.js";

import { requireAuth } from "../middleware/authMiddleware.js";

import { registerSchema, loginSchema } from "../validators/authSchemas.js";

import {
  registerStudent,
  loginUser,
  getCurrentUser,
  logoutUser,
} from "../controllers/authController.js";

const router = Router();

// Register a new student
router.post("/register", validateBody(registerSchema), registerStudent);

// Login existing user
router.post("/login", validateBody(loginSchema), loginUser);

// Get logged-in user's information
router.get("/me", requireAuth, getCurrentUser);

// Logout user
router.post("/logout", logoutUser);

export default router;
