import React, { useState, useEffect } from 'react';
import { submitAnswers } from '../api';
import { MCQQuestion, AssessmentResult } from '../types';
import './QuizInterface.css';

interface QuizInterfaceProps {
  topic: string;
  questions: MCQQuestion[];
  sessionKey?: string;
  timerDuration?: number;
  onQuizComplete: (results: AssessmentResult) => void;
  onQuitQuiz: () => void;
}

const QuizInterface: React.FC<QuizInterfaceProps> = ({ topic, questions, sessionKey, timerDuration = 30, onQuizComplete, onQuitQuiz }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[]>(new Array(questions.length).fill(-1));
  const [skippedQuestions, setSkippedQuestions] = useState<Set<number>>(new Set());
  const [loading, setLoading] = useState(false);
  const [showQuitConfirm, setShowQuitConfirm] = useState(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [timeLeft, setTimeLeft] = useState(timerDuration * 60); // Convert minutes to seconds
  const [showTimeoutModal, setShowTimeoutModal] = useState(false);

  // Timer effect
  useEffect(() => {
    if (timeLeft <= 0) {
      setShowTimeoutModal(true);
      setTimeout(() => {
        handleSubmit();
      }, 3000); // Auto-submit after 3 seconds
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleAnswerSelect = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = optionIndex;
    setAnswers(newAnswers);
    
    // Remove from skipped if answered
    const newSkipped = new Set(skippedQuestions);
    newSkipped.delete(currentQuestion);
    setSkippedQuestions(newSkipped);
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

  const handleSkip = () => {
    const newSkipped = new Set(skippedQuestions);
    newSkipped.add(currentQuestion);
    setSkippedQuestions(newSkipped);
    
    // Clear any existing answer when skipping
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = -1;
    setAnswers(newAnswers);
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handleQuestionJump = (questionIndex: number) => {
    setCurrentQuestion(questionIndex);
  };

  const handleSubmitClick = () => {
    if (skippedQuestions.size > 0) {
      setShowSubmitConfirm(true);
    } else {
      handleSubmit();
    }
  };

  const handleSubmitConfirm = () => {
    setShowSubmitConfirm(false);
    handleSubmit();
  };

  const handleSubmitCancel = () => {
    setShowSubmitConfirm(false);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const results = await submitAnswers(topic, answers, sessionKey);
      // Add skipped questions count to results
      results.skippedQuestions = skippedQuestions.size;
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
  const answeredCount = answers.filter(answer => answer !== -1).length;
  const totalProcessed = answeredCount + skippedQuestions.size;
  const canSubmit = totalProcessed === questions.length;
  const canProceed = answers[currentQuestion] !== -1 || skippedQuestions.has(currentQuestion);

  const getQuestionStatus = (index: number) => {
    if (answers[index] !== -1) return 'answered';
    if (skippedQuestions.has(index)) return 'skipped';
    return 'unanswered';
  };

  return (
    <div className="quiz-interface-fullscreen">
      <div className="quiz-layout">
        {/* Question Numbers Sidebar */}
        <div className="question-numbers-sidebar">
          <div className="sidebar-header">
            <h3>Questions</h3>
            <div className="progress-info">
              <span>{answeredCount}/{questions.length}</span>
            </div>
          </div>
          <div className="question-numbers-grid">
            {questions.map((_, index) => {
              const status = getQuestionStatus(index);
              return (
                <button
                  key={index}
                  onClick={() => handleQuestionJump(index)}
                  className={`question-number-btn ${
                    index === currentQuestion ? 'current' : ''
                  } ${status}`}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Quiz Content */}
        <div className="quiz-main-content">
          <div className="quiz-header">
            <div className="topic-info">
              <h2>{topic} Assessment</h2>
              <span className="question-counter">Question {currentQuestion + 1} of {questions.length}</span>
            </div>
            <div className="timer-display">
              <span className={`timer ${timeLeft <= 300 ? 'warning' : ''} ${timeLeft <= 60 ? 'critical' : ''}`}>
                ⏱️ {formatTime(timeLeft)}
              </span>
            </div>
            <button className="quit-btn" onClick={() => setShowQuitConfirm(true)}>✕ Quit</button>
          </div>

          <div className="question-section">
            <div className="question-container">
              <h3>{questions[currentQuestion]?.question}</h3>
            </div>

            <div className="options-container">
              {questions[currentQuestion]?.options.map((option, index) => {
                const isSelected = answers[currentQuestion] === index;
                const optionLetter = String.fromCharCode(65 + index);
                
                return (
                  <div
                    key={index}
                    className={`option ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleAnswerSelect(index)}
                  >
                    <span className="option-letter">{optionLetter}</span>
                    <span className="option-text">{option}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="quiz-navigation">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="nav-button"
            >
              ← Previous
            </button>
            
            <button
              onClick={handleSkip}
              className="nav-button skip-button"
            >
              Skip
            </button>

            {isLastQuestion && canSubmit ? (
              <button
                onClick={handleSubmitClick}
                disabled={loading}
                className="nav-button submit-button"
              >
                {loading ? 'Submitting...' : 'Submit Quiz'}
              </button>
            ) : (
              <button
                onClick={handleNext}
                disabled={!canProceed}
                className="nav-button"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Timeout Modal */}
      {showTimeoutModal && (
        <div className="modal-overlay">
          <div className="timeout-modal">
            <div className="modal-header">
              <h3>⏰ Time's Up!</h3>
            </div>
            <div className="modal-content">
              <p>The quiz time has expired.</p>
              <p className="modal-warning">Your quiz is being submitted automatically...</p>
            </div>
          </div>
        </div>
      )}

      {/* Submit Confirmation Modal */}
      {showSubmitConfirm && (
        <div className="modal-overlay">
          <div className="submit-confirm-modal">
            <div className="modal-header">
              <h3>⚠️ Skipped Questions Detected</h3>
            </div>
            <div className="modal-content">
              <p>You have <strong>{skippedQuestions.size} skipped question{skippedQuestions.size > 1 ? 's' : ''}</strong>.</p>
              <p>These questions will not be counted in your assessment.</p>
              <p className="modal-warning">Do you want to submit the quiz anyway?</p>
            </div>
            <div className="modal-actions">
              <button 
                className="modal-btn secondary"
                onClick={handleSubmitCancel}
              >
                Cancel
              </button>
              <button 
                className="modal-btn primary"
                onClick={handleSubmitConfirm}
              >
                Submit Quiz
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quit Confirmation Modal */}
      {showQuitConfirm && (
        <div className="modal-overlay">
          <div className="quit-modal">
            <h3>Quit Quiz?</h3>
            <p>Your progress will not be saved.</p>
            <div className="modal-actions">
              <button onClick={() => setShowQuitConfirm(false)}>Continue</button>
              <button onClick={handleQuitConfirm}>Quit</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizInterface;