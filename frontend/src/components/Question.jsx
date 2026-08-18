function Question({ question, selectedOption, onSelect }) {
  return (
    <div className="question">
      <h3>{question.question_text}</h3>

      <div className="options">
        {question.options.map((option) => (
          <label key={option.id} className="option">
            <input
              type="radio"
              name={`question-${question.id}`}
              value={option.id}
              checked={selectedOption === option.id}
              onChange={() => onSelect(question.id, option.id)}
            />

            {option.option_text}
          </label>
        ))}
      </div>
    </div>
  );
}

export default Question;
