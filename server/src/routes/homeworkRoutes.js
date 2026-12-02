import express from "express";

import {
  createHomework,
  getTeacherHomework,
  getStudentHomework,
} from "../controllers/homeworkController.js";

import { requireAuth } from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";
import validateBody from "../middleware/validateMiddleware.js";

import { createHomeworkSchema } from "../validators/homeworkSchemas.js";

const router = express.Router();

// All homework routes require login
router.use(requireAuth);

// Teacher creates homework
router.post(
  "/",
  requireRole("teacher"),
  validateBody(createHomeworkSchema),
  createHomework,
);

// Teacher views their homework
router.get("/teacher", requireRole("teacher"), getTeacherHomework);

// Student views their class homework
router.get("/student", requireRole("student"), getStudentHomework);

export default router;
