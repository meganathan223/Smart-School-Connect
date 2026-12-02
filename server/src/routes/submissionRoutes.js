import express from "express";

import {
  createSubmission,
  getStudentSubmissions,
  getTeacherSubmissions,
  reviewSubmission,
} from "../controllers/submissionController.js";

import { requireAuth } from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";
import validateBody from "../middleware/validateMiddleware.js";

import {
  createSubmissionSchema,
  reviewSubmissionSchema,
} from "../validators/submissionSchemas.js";

const router = express.Router();

// All submission routes require login
router.use(requireAuth);

// Student routes
router.post(
  "/",
  requireRole("student"),
  validateBody(createSubmissionSchema),
  createSubmission,
);

router.get("/student", requireRole("student"), getStudentSubmissions);

// Teacher routes
router.get("/teacher", requireRole("teacher"), getTeacherSubmissions);

router.patch(
  "/:id/review",
  requireRole("teacher"),
  validateBody(reviewSubmissionSchema),
  reviewSubmission,
);

export default router;
