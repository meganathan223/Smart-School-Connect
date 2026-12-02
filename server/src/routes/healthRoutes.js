import { Router } from "express";

import { getHealth } from "../controllers/healthController.js";

const router = Router();

// GET request to check backend status
router.get("/", getHealth);

export default router;
