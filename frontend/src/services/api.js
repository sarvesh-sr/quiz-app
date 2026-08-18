const API_URL = "http://localhost:5000/api";

const request = async (url, options = {}) => {
  const response = await fetch(`${API_URL}${url}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Something went wrong");
  }

  return data;
};

export const registerUser = (name, email, password) =>
  request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password }),
  });

export const loginUser = (email, password) =>
  request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const getMe = (token) =>
  request("/auth/me", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export const getQuizzes = () => request("/quizzes");

export const getQuiz = (id) => request(`/quizzes/${id}`);

export const createQuiz = (token, quiz) =>
  request("/quizzes", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(quiz),
  });

export const startAttempt = (token, quizId) =>
  request(`/attempts/quiz/${quizId}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export const submitAttempt = (token, attemptId, answers) =>
  request(`/attempts/${attemptId}/submit`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ answers }),
  });

export const getAttempt = (token, attemptId) =>
  request(`/attempts/${attemptId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

export const getUserResults = (token, userId) =>
  request(`/attempts/user/${userId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
