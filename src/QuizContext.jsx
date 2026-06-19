import React, { createContext, useState, useEffect } from 'react';
import { quizData } from './quizData';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [questions, setQuestions] = useState([]);
  const [selectedAnswers, setSelectedAnswers] = useState({});

  useEffect(() => {
    // 3. Use the useEffect Hook to display the questions and answer options from the state.
    setQuestions(quizData);
  }, []);

  const handleSelectAnswer = (questionIndex, answer) => {
    // 2. Update the state with the user's input using the useState Hook.
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIndex]: answer
    }));
  };

  return (
    <QuizContext.Provider value={{ questions, selectedAnswers, handleSelectAnswer }}>
      {children}
    </QuizContext.Provider>
  );
};
