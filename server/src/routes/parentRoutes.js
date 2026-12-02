import express from "express";

import {
  getParentChildren,
  getChildHomework,
} from "../controllers/parentController.js";

import { requireAuth } from "../middleware/authMiddleware.js";
import requireRole from "../middleware/roleMiddleware.js";

const router = express.Router();

// All parent routes require authentication
router.use(requireAuth);

// Only parents can access these endpoints
router.use(requireRole("parent"));

// Get children linked to the logged-in parent
router.get("/children", getParentChildren);

// Get homework and progress for a selected child
router.get("/children/:studentId/homework", getChildHomework);

export default router;
