import { useEffect, useState } from "react";

import { getQuizzes } from "../services/api.js";
import QuizCard from "../components/QuizCard.jsx";

function Home() {
  const [quizzes, setQuizzes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadQuizzes = async () => {
      try {
        const data = await getQuizzes();
        setQuizzes(data.quizzes);
      } catch (error) {
        setError(error.message);
      }
    };

    loadQuizzes();
  }, []);

  return (
    <div className="page">
      <h1>Available Quizzes</h1>

      {error && <p className="error">{error}</p>}

      <div className="quiz-grid">
        {quizzes.map((quiz) => (
          <QuizCard key={quiz.id} quiz={quiz} />
        ))}
      </div>

      {quizzes.length === 0 && !error && <p>No quizzes available.</p>}
    </div>
  );
}

export default Home;
