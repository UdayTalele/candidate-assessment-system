import React, { useState } from 'react';
import { submitAnswers } from '../api';
import { MCQQuestion, AssessmentResult } from '../types';

interface QuizInterfaceProps {
  topic: string;
  questions: MCQQuestion[];
  onQuizComplete: (results: AssessmentResult) => void;
}

const QuizInterface: React.FC<QuizInterfaceProps> = ({ topic, questions, onQuizComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [loading, setLoading] = useState(false);

  const handleAnswerSelect = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const results = await submitAnswers(topic, answers);
      onQuizComplete(results);
    } catch (error) {
      console.error('Error submitting answers:', error);
    } finally {
      setLoading(false);
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;
  const canSubmit = answers.every(answer => answer !== -1);

  return (
    <div className="quiz-interface">
      <div className="quiz-header">
        <h2>{topic} Assessment</h2>
        <p>Question {currentQuestion + 1} of {questions.length}</p>
        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="question-container">
        <h3>{questions[currentQuestion]?.question}</h3>
        <div className="options">
          {questions[currentQuestion]?.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(index)}
              className={`option ${answers[currentQuestion] === index ? 'selected' : ''}`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="quiz-navigation">
        <button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          Previous
        </button>

        {isLastQuestion ? (
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || loading}
            className="submit-btn"
          >
            {loading ? 'Submitting...' : 'Submit Quiz'}
          </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={answers[currentQuestion] === -1}
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizInterface;