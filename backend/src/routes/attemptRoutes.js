import express from "express";

import {
  startAttempt,
  submitAttempt,
  getAttempt,
  getUserResults,
} from "../controllers/attemptController.js";

import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/quiz/:quizId", authenticate, startAttempt);

router.post("/:attemptId/submit", authenticate, submitAttempt);

router.get("/:attemptId", authenticate, getAttempt);

router.get("/user/:userId", authenticate, getUserResults);

export default router;
