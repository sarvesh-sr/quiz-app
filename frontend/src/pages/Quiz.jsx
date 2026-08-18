import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getQuiz, startAttempt, submitAttempt } from "../services/api.js";

import Question from "../components/Question.jsx";

function Quiz() {
  const { id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const [quiz, setQuiz] = useState(null);
  const [attemptId, setAttemptId] = useState(null);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const data = await getQuiz(id);
        setQuiz(data.quiz);

        const attempt = await startAttempt(token, id);

        setAttemptId(attempt.attemptId);
      } catch (error) {
        setError(error.message);
      }
    };

    loadQuiz();
  }, [id, token]);

  const selectAnswer = (questionId, optionId) => {
    setAnswers((previous) => ({
      ...previous,
      [questionId]: optionId,
    }));
  };

  const handleSubmit = async () => {
    setSubmitting(true);

    try {
      const answerList = Object.entries(answers).map(
        ([questionId, selectedOptionId]) => ({
          questionId: Number(questionId),
          selectedOptionId: Number(selectedOptionId),
        }),
      );

      await submitAttempt(token, attemptId, answerList);

      navigate(`/result/${attemptId}`);
    } catch (error) {
      setError(error.message);
      setSubmitting(false);
    }
  };

  if (error) {
    return (
      <div className="page">
        <p className="error">{error}</p>
      </div>
    );
  }

  if (!quiz) {
    return (
      <div className="page">
        <p>Loading quiz...</p>
      </div>
    );
  }

  return (
    <div className="page">
      <h1>{quiz.title}</h1>

      <p>{quiz.description}</p>

      {quiz.questions.map((question, index) => (
        <div key={question.id}>
          <p>Question {index + 1}</p>

          <Question
            question={question}
            selectedOption={answers[question.id]}
            onSelect={selectAnswer}
          />
        </div>
      ))}

      <button onClick={handleSubmit} disabled={submitting}>
        {submitting ? "Submitting..." : "Submit Quiz"}
      </button>
    </div>
  );
}

export default Quiz;
