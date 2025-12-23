import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './components/LoginPage';
import UserProfile from './components/UserProfile';
import TopicInput from './components/TopicInput';
import QuizInterface from './components/QuizInterface';
import ResultsPage from './components/ResultsPage';
import AdminDashboard from './components/AdminDashboard';
import { MCQQuestion, AssessmentResult } from './types';

type AppState = 'input' | 'quiz' | 'results';

const AppContent: React.FC = () => {
  const { user } = useAuth();
  const [currentState, setCurrentState] = useState<AppState>('input');
  const [topic, setTopic] = useState<string>('');
  const [questions, setQuestions] = useState<MCQQuestion[]>([]);
  const [results, setResults] = useState<AssessmentResult | null>(null);

  const [sessionKey, setSessionKey] = useState<string>('');

  const handleTopicSubmit = (selectedTopic: string, mcqQuestions: MCQQuestion[], sessionKey?: string) => {
    setTopic(selectedTopic);
    setQuestions(mcqQuestions);
    setSessionKey(sessionKey || '');
    setCurrentState('quiz');
  };

  const handleQuizComplete = (assessmentResults: AssessmentResult) => {
    setResults(assessmentResults);
    setCurrentState('results');
  };

  const handleRestart = () => {
    setCurrentState('input');
    setTopic('');
    setQuestions([]);
    setResults(null);
  };

  if (!user) {
    return <LoginPage />;
  }

  // Show Admin Dashboard for admin users
  if (user.role === 'admin') {
    return <AdminDashboard />;
  }

  // Show regular assessment interface for users
  return (
    <div className="App">
      {currentState === 'input' && (
        <>
          <header className="App-header">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
              <div>
                <h1>🎯 Candidate Assessment Platform</h1>
                <p>AI-powered technical assessments for modern recruitment</p>
              </div>
              <UserProfile />
            </div>
          </header>
          
          <main className="App-main">
            <TopicInput onTopicSubmit={handleTopicSubmit} />
          </main>
        </>
      )}
      
      {currentState === 'quiz' && (
        <QuizInterface 
          topic={topic}
          questions={questions}
          sessionKey={sessionKey}
          onQuizComplete={handleQuizComplete}
          onQuitQuiz={handleRestart}
        />
      )}
      
      {currentState === 'results' && results && (
        <ResultsPage 
          results={results}
          topic={topic}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<AppContent />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;