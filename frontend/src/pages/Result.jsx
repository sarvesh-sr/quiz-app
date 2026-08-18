import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getAttempt } from "../services/api.js";

function Result() {
  const { id } = useParams();

  const token = localStorage.getItem("token");

  const [attempt, setAttempt] = useState(null);

  const [error, setError] = useState("");

  useEffect(() => {
    const loadResult = async () => {
      try {
        const data = await getAttempt(token, id);

        setAttempt(data.attempt);
      } catch (error) {
        setError(error.message);
      }
    };

    loadResult();
  }, [id, token]);

  if (error) {
    return (
      <div className="page">
        <p className="error">{error}</p>
      </div>
    );
  }

  if (!attempt) {
    return (
      <div className="page">
        <p>Loading result...</p>
      </div>
    );
  }

  return (
    <div className="page result">
      <h1>Quiz Completed!</h1>

      <h2>Score: {attempt.score}</h2>

      <p>Completed at: {new Date(attempt.completed_at).toLocaleString()}</p>

      <Link to="/">Back to Quizzes</Link>
    </div>
  );
}

export default Result;
