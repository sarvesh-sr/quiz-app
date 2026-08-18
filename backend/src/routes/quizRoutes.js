import express from "express";

import {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  updateQuiz,
  deleteQuiz,
} from "../controllers/quizController.js";

import { authenticate, requireAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getAllQuizzes);
router.get("/:id", getQuizById);

router.post("/", authenticate, requireAdmin, createQuiz);

router.put("/:id", authenticate, requireAdmin, updateQuiz);

router.delete("/:id", authenticate, requireAdmin, deleteQuiz);

export default router;
