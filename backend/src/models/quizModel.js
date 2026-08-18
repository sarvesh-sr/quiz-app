import pool from "../config/db.js";

export const createQuiz = async (title, description, createdBy) => {
  const [result] = await pool.execute(
    `INSERT INTO quizzes
            (title, description, created_by)
         VALUES (?, ?, ?)`,
    [title, description, createdBy],
  );

  return result.insertId;
};

export const getAllQuizzes = async () => {
  const [rows] = await pool.execute(
    `SELECT
            id,
            title,
            description,
            created_by,
            created_at
         FROM quizzes
         ORDER BY created_at DESC`,
  );

  return rows;
};

export const getQuizById = async (quizId) => {
  const [quizRows] = await pool.execute(
    `SELECT
            id,
            title,
            description,
            created_by,
            created_at
         FROM quizzes
         WHERE id = ?`,
    [quizId],
  );

  if (quizRows.length === 0) {
    return null;
  }

  const quiz = quizRows[0];

  const [questions] = await pool.execute(
    `SELECT
            id,
            question_text
         FROM questions
         WHERE quiz_id = ?`,
    [quizId],
  );

  for (const question of questions) {
    const [options] = await pool.execute(
      `SELECT
                id,
                option_text
             FROM options
             WHERE question_id = ?`,
      [question.id],
    );

    question.options = options;
  }

  quiz.questions = questions;

  return quiz;
};

export const addQuestion = async (quizId, questionText) => {
  const [result] = await pool.execute(
    `INSERT INTO questions
            (quiz_id, question_text)
         VALUES (?, ?)`,
    [quizId, questionText],
  );

  return result.insertId;
};

export const addOption = async (questionId, optionText, isCorrect) => {
  const [result] = await pool.execute(
    `INSERT INTO options
            (question_id, option_text, is_correct)
         VALUES (?, ?, ?)`,
    [questionId, optionText, isCorrect],
  );

  return result.insertId;
};

export const updateQuiz = async (quizId, title, description) => {
  const [result] = await pool.execute(
    `UPDATE quizzes
         SET title = ?, description = ?
         WHERE id = ?`,
    [title, description, quizId],
  );

  return result.affectedRows;
};

export const deleteQuiz = async (quizId) => {
  const [result] = await pool.execute(
    `DELETE FROM quizzes
         WHERE id = ?`,
    [quizId],
  );

  return result.affectedRows;
};
