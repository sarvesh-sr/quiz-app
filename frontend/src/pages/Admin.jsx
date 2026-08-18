import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { createQuiz } from "../services/api.js";

function Admin() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [questions, setQuestions] = useState([
    {
      questionText: "",
      options: [
        {
          optionText: "",
          isCorrect: false,
        },
        {
          optionText: "",
          isCorrect: false,
        },
        {
          optionText: "",
          isCorrect: false,
        },
        {
          optionText: "",
          isCorrect: false,
        },
      ],
    },
  ]);

  const [error, setError] = useState("");

  const updateQuestion = (questionIndex, value) => {
    setQuestions((previous) =>
      previous.map((question, index) =>
        index === questionIndex
          ? {
              ...question,
              questionText: value,
            }
          : question,
      ),
    );
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    setQuestions((previous) =>
      previous.map((question, index) => {
        if (index !== questionIndex) {
          return question;
        }

        const options = question.options.map((option, index) =>
          index === optionIndex
            ? {
                ...option,
                optionText: value,
              }
            : option,
        );

        return {
          ...question,
          options,
        };
      }),
    );
  };

  const setCorrectOption = (questionIndex, optionIndex) => {
    setQuestions((previous) =>
      previous.map((question, index) => {
        if (index !== questionIndex) {
          return question;
        }

        return {
          ...question,
          options: question.options.map((option, index) => ({
            ...option,
            isCorrect: index === optionIndex,
          })),
        };
      }),
    );
  };

  const addQuestion = () => {
    setQuestions((previous) => [
      ...previous,
      {
        questionText: "",
        options: [
          {
            optionText: "",
            isCorrect: false,
          },
          {
            optionText: "",
            isCorrect: false,
          },
          {
            optionText: "",
            isCorrect: false,
          },
          {
            optionText: "",
            isCorrect: false,
          },
        ],
      },
    ]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await createQuiz(token, {
        title,
        description,
        questions,
      });

      navigate("/");
    } catch (error) {
      setError(error.message);
    }
  };

  return (
    <div className="page">
      <h1>Create Quiz</h1>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Quiz title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {questions.map((question, questionIndex) => (
          <div className="admin-question" key={questionIndex}>
            <h3>Question {questionIndex + 1}</h3>

            <input
              type="text"
              placeholder="Question"
              value={question.questionText}
              onChange={(e) => updateQuestion(questionIndex, e.target.value)}
              required
            />

            {question.options.map((option, optionIndex) => (
              <div className="admin-option" key={optionIndex}>
                <input
                  type="radio"
                  name={`correct-${questionIndex}`}
                  checked={option.isCorrect}
                  onChange={() => setCorrectOption(questionIndex, optionIndex)}
                />

                <input
                  type="text"
                  placeholder={`Option ${optionIndex + 1}`}
                  value={option.optionText}
                  onChange={(e) =>
                    updateOption(questionIndex, optionIndex, e.target.value)
                  }
                  required
                />
              </div>
            ))}
          </div>
        ))}

        <button type="button" onClick={addQuestion}>
          Add Question
        </button>

        <button type="submit">Create Quiz</button>
      </form>
    </div>
  );
}

export default Admin;
