import React, { useContext } from 'react';
import { QuizContext } from './QuizContext';

const Question = ({ questionData, index }) => {
  // 4. Use the useContext Hook to access the selected answer from the state.
  const { selectedAnswers, handleSelectAnswer } = useContext(QuizContext);
  
  const selectedAnswer = selectedAnswers[index];
  const isAnswered = selectedAnswer !== undefined;
  const isCorrect = selectedAnswer === questionData.correctAnswer;

  return (
    <div className="question-card">
      <h3>{questionData.question}</h3>
      <div className="answers-list">
        {questionData.answers.map((answer, i) => (
          <label key={i} className={`answer-option ${isAnswered && selectedAnswer === answer ? (isCorrect ? 'correct-option' : 'incorrect-option') : ''}`}>
            <input 
              type="radio" 
              name={`question-${index}`} 
              value={answer}
              checked={selectedAnswer === answer}
              onChange={() => handleSelectAnswer(index, answer)}
              disabled={isAnswered} 
            />
            {answer}
          </label>
        ))}
      </div>
      {/* Compare the selected answer with the correct answer... Display whether correct or incorrect */}
      {isAnswered && (
        <div className={`feedback ${isCorrect ? 'correct' : 'incorrect'}`}>
          {isCorrect ? 'Correct!' : 'Incorrect!'}
        </div>
      )}
    </div>
  );
};

export default Question;
