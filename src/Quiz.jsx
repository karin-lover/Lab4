import React, { useContext } from 'react';
import { QuizContext } from './QuizContext';
import Question from './Question';

const Quiz = () => {
  const { questions } = useContext(QuizContext);

  return (
    <div className="quiz-container">
      <h1>React Quiz</h1>
      {questions.length > 0 ? (
        questions.map((q, index) => (
          <Question key={index} questionData={q} index={index} />
        ))
      ) : (
        <p>Loading questions...</p>
      )}
    </div>
  );
};

export default Quiz;
