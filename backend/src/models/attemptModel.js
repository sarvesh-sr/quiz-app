import pool from "../config/db.js";

export const createAttempt = async (quizId, userId) => {
  const [result] = await pool.execute(
    `INSERT INTO quiz_attempts
            (quiz_id, user_id)
         VALUES (?, ?)`,
    [quizId, userId],
  );

  return result.insertId;
};

export const getAttemptById = async (attemptId) => {
  const [rows] = await pool.execute(
    `SELECT
            id,
            quiz_id,
            user_id,
            score,
            started_at,
            completed_at
         FROM quiz_attempts
         WHERE id = ?`,
    [attemptId],
  );

  return rows[0];
};

export const saveAnswer = async (attemptId, questionId, selectedOptionId) => {
  const [result] = await pool.execute(
    `INSERT INTO answers
            (attempt_id, question_id, selected_option_id)
         VALUES (?, ?, ?)`,
    [attemptId, questionId, selectedOptionId],
  );

  return result.insertId;
};

export const getAttemptAnswers = async (attemptId) => {
  const [rows] = await pool.execute(
    `SELECT
            a.question_id,
            a.selected_option_id,
            o.is_correct
         FROM answers a
         JOIN options o
             ON a.selected_option_id = o.id
         WHERE a.attempt_id = ?`,
    [attemptId],
  );

  return rows;
};

export const completeAttempt = async (attemptId, score) => {
  const [result] = await pool.execute(
    `UPDATE quiz_attempts
         SET
            score = ?,
            completed_at = CURRENT_TIMESTAMP
         WHERE id = ?`,
    [score, attemptId],
  );

  return result.affectedRows;
};

export const getUserResults = async (userId) => {
  const [rows] = await pool.execute(
    `SELECT
            qa.id AS attempt_id,
            q.id AS quiz_id,
            q.title,
            qa.score,
            qa.started_at,
            qa.completed_at
         FROM quiz_attempts qa
         JOIN quizzes q
             ON qa.quiz_id = q.id
         WHERE qa.user_id = ?
         ORDER BY qa.completed_at DESC`,
    [userId],
  );

  return rows;
};
