import {
  createQuiz as createQuizModel,
  getAllQuizzes as getAllQuizzesModel,
  getQuizById as getQuizByIdModel,
  addQuestion,
  addOption,
  updateQuiz as updateQuizModel,
  deleteQuiz as deleteQuizModel,
} from "../models/quizModel.js";

export const createQuiz = async (req, res) => {
  try {
    const { title, description, questions } = req.body;

    if (!title) {
      return res.status(400).json({
        message: "Quiz title is required",
      });
    }

    if (!questions || !Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({
        message: "At least one question is required",
      });
    }

    const quizId = await createQuizModel(
      title,
      description || null,
      req.user.id,
    );

    for (const question of questions) {
      if (!question.questionText) {
        continue;
      }

      const questionId = await addQuestion(quizId, question.questionText);

      if (Array.isArray(question.options)) {
        for (const option of question.options) {
          await addOption(
            questionId,
            option.optionText,
            option.isCorrect || false,
          );
        }
      }
    }

    const quiz = await getQuizByIdModel(quizId);

    res.status(201).json({
      message: "Quiz created successfully",
      quiz,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

export const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await getAllQuizzesModel();

    res.json({
      quizzes,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

export const getQuizById = async (req, res) => {
  try {
    const quizId = Number(req.params.id);

    if (Number.isNaN(quizId)) {
      return res.status(400).json({
        message: "Invalid quiz ID",
      });
    }

    const quiz = await getQuizByIdModel(quizId);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    res.json({
      quiz,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

export const updateQuiz = async (req, res) => {
  try {
    const quizId = Number(req.params.id);
    const { title, description } = req.body;

    if (Number.isNaN(quizId)) {
      return res.status(400).json({
        message: "Invalid quiz ID",
      });
    }

    if (!title) {
      return res.status(400).json({
        message: "Quiz title is required",
      });
    }

    const quiz = await getQuizByIdModel(quizId);

    if (!quiz) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    const updated = await updateQuizModel(quizId, title, description || null);

    if (!updated) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    const updatedQuiz = await getQuizByIdModel(quizId);

    res.json({
      message: "Quiz updated successfully",
      quiz: updatedQuiz,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

export const deleteQuiz = async (req, res) => {
  try {
    const quizId = Number(req.params.id);

    if (Number.isNaN(quizId)) {
      return res.status(400).json({
        message: "Invalid quiz ID",
      });
    }

    const deleted = await deleteQuizModel(quizId);

    if (!deleted) {
      return res.status(404).json({
        message: "Quiz not found",
      });
    }

    res.json({
      message: "Quiz deleted successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};
