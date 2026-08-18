import { Link } from "react-router-dom";

function QuizCard({ quiz }) {
  return (
    <div className="quiz-card">
      <h3>{quiz.title}</h3>

      <p>{quiz.description || "No description available"}</p>

      <Link to={`/quiz/${quiz.id}`}>Start Quiz</Link>
    </div>
  );
}

export default QuizCard;
