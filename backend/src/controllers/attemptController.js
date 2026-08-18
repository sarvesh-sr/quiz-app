import {
  createAttempt,
  getAttemptById,
  saveAnswer,
  getAttemptAnswers,
  completeAttempt,
  getUserResults as getUserResultsModel,
} from "../models/attemptModel.js";

import { getQuizById } from "../models/quizModel.js";

export const startAttempt = async (req, res) => {
  try {
    const quizId = Number(req.params.quizId);

    if (Number.isNaN(quizId)) {
      return res.status(400).json({
        message: "Invalid quiz ID",
      });
    }

    const quiz = await getQuizById(quizId);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    const attemptId = await createAttempt(quizId, req.user.id);

    res.status(201).json({
      message: "Quiz attempt started",
      attemptId,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

export const submitAttempt = async (req, res) => {
  try {
    const attemptId = Number(req.params.attemptId);
    const { answers } = req.body;

    if (Number.isNaN(attemptId)) {
      return res.status(400).json({
        message: "Invalid attempt ID",
      });
    }

    if (!Array.isArray(answers)) {
      return res.status(400).json({
        message: "Answers must be an array",
      });
    }

    const attempt = await getAttemptById(attemptId);

    if (!attempt) {
      return res.status(404).json({
        message: "Attempt not found",
      });
    }

    if (attempt.user_id !== req.user.id) {
      return res.status(403).json({
        message: "You cannot submit this attempt",
      });
    }

    if (attempt.completed_at) {
      return res.status(400).json({
        message: "Attempt has already been submitted",
      });
    }

    for (const answer of answers) {
      await saveAnswer(attemptId, answer.questionId, answer.selectedOptionId);
    }

    const submittedAnswers = await getAttemptAnswers(attemptId);

    let score = 0;

    for (const answer of submittedAnswers) {
      if (answer.is_correct) {
        score++;
      }
    }

    await completeAttempt(attemptId, score);

    res.json({
      message: "Quiz submitted successfully",
      score,
      totalQuestions: submittedAnswers.length,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

export const getAttempt = async (req, res) => {
  try {
    const attemptId = Number(req.params.attemptId);

    if (Number.isNaN(attemptId)) {
      return res.status(400).json({
        message: "Invalid attempt ID",
      });
    }

    const attempt = await getAttemptById(attemptId);

    if (!attempt) {
      return res.status(404).json({
        message: "Attempt not found",
      });
    }

    if (attempt.user_id !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    res.json({
      attempt,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

export const getUserResults = async (req, res) => {
  try {
    const userId = Number(req.params.userId);

    if (Number.isNaN(userId)) {
      return res.status(400).json({
        message: "Invalid user ID",
      });
    }

    if (userId !== req.user.id && !req.user.isAdmin) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    const results = await getUserResults(userId);

    res.json({
      results,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};
