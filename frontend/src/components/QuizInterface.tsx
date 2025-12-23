import React, { useState } from 'react';
import { submitAnswers } from '../api';
import { MCQQuestion, AssessmentResult } from '../types';
import './QuizInterface.css';

interface QuizInterfaceProps {
  topic: string;
  questions: MCQQuestion[];
  sessionKey?: string;
  onQuizComplete: (results: AssessmentResult) => void;
  onQuitQuiz: () => void;
}

const QuizInterface: React.FC<QuizInterfaceProps> = ({ topic, questions, sessionKey, onQuizComplete, onQuitQuiz }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [loading, setLoading] = useState(false);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);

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
      const results = await submitAnswers(topic, answers, sessionKey);
      onQuizComplete(results);
    } catch (error) {
      console.error('Error submitting answers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleQuitConfirm = () => {
    onQuitQuiz();
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestion === questions.length - 1;
  const canSubmit = answers.every(answer => answer !== -1);
  const answeredCount = answers.filter(answer => answer !== -1).length;

  return (
    <>
      <div className="quiz-container">
        {/* Exit Quiz Button */}
        <button 
          className="exit-quiz-btn"
          onClick={() => setShowQuitConfirm(true)}
          title="Exit Quiz"
        >
          ✕
        </button>

        <div className="quiz-wrapper">
          {/* Left Sidebar - Progress & Navigation */}
          <div className="quiz-sidebar">
            <div className="quiz-info">
              <div className="topic-badge">
                <span className="topic-icon">🎯</span>
                <span className="topic-name">{topic}</span>
              </div>
              
              <div className="progress-section">
                <div className="progress-header">
                  <span className="progress-title">Progress</span>
                  <span className="progress-percentage">{Math.round(progress)}%</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <div className="progress-stats">
                  <span>{answeredCount}/{questions.length} Answered</span>
                </div>
              </div>

              <div className="question-navigator">
                <h4>Questions</h4>
                <div className="question-grid">
                  {questions.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentQuestion(index)}
                      className={`question-nav-btn ${
                        index === currentQuestion ? 'active' : ''
                      } ${
                        answers[index] !== -1 ? 'answered' : ''
                      }`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="quiz-main">
            <div className="question-header">
              <div className="question-meta">
                <span className="question-number">Question {currentQuestion + 1}</span>
                <span className="question-total">of {questions.length}</span>
              </div>
            </div>

            <div className="question-content">
              <div className="question-card">
                <h2 className="question-text">
                  {questions[currentQuestion]?.question}
                </h2>
              </div>

              <div className="options-grid">
                {questions[currentQuestion]?.options.map((option, index) => {
                  const isSelected = answers[currentQuestion] === index;
                  const optionLetter = String.fromCharCode(65 + index);
                  
                  return (
                    <div
                      key={index}
                      className={`option-card ${
                        isSelected ? 'selected' : ''
                      }`}
                      onClick={() => handleAnswerSelect(index)}
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="option-header">
                        <div className="option-letter">{optionLetter}</div>
                        {isSelected && (
                          <div className="selected-check">✓</div>
                        )}
                      </div>
                      <div className="option-content">
                        {option}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="quiz-controls">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="control-btn secondary"
              >
                ← Previous
              </button>

              <div className="control-center">
                <span className="answered-indicator">
                  {answers[currentQuestion] !== -1 ? '✓ Answered' : 'Select an answer'}
                </span>
              </div>

              {isLastQuestion ? (
                <button
                  onClick={handleSubmit}
                  disabled={!canSubmit || loading}
                  className="control-btn primary submit"
                >
                  {loading ? (
                    <>
                      <div className="btn-spinner"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Quiz →
                    </>
                  )}
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  disabled={answers[currentQuestion] === -1}
                  className="control-btn primary"
                >
                  Next →
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Quit Confirmation Modal */}
      {showQuitConfirm && (
        <div className="modal-overlay">
          <div className="quit-modal">
            <div className="modal-header">
              <h3>⚠️ Quit Quiz?</h3>
            </div>
            <div className="modal-content">
              <p>Are you sure you want to quit this assessment?</p>
              <p className="modal-warning">Your progress will not be saved.</p>
            </div>
            <div className="modal-actions">
              <button 
                className="modal-btn secondary"
                onClick={() => setShowQuitConfirm(false)}
              >
                Continue Quiz
              </button>
              <button 
                className="modal-btn danger"
                onClick={handleQuitConfirm}
              >
                Quit Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default QuizInterface;