import express from "express";

import { getTeacherClasses } from "../controllers/schoolClassController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";

const router = express.Router();

// All routes require authentication
router.use(requireAuth);

// Only teachers can access their assigned classes
router.get("/teacher", requireRole("teacher"), getTeacherClasses);

export default router;
