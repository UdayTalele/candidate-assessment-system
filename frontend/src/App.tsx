import React, { useState } from 'react';
import './App.css';
import TopicInput from './components/TopicInput';
import QuizInterface from './components/QuizInterface';
import ResultsPage from './components/ResultsPage';
import { MCQQuestion, AssessmentResult } from './types';

type AppState = 'input' | 'quiz' | 'results';

function App() {
  const [currentState, setCurrentState] = useState<AppState>('input');
  const [topic, setTopic] = useState<string>('');
  const [questions, setQuestions] = useState<MCQQuestion[]>([]);
  const [results, setResults] = useState<AssessmentResult | null>(null);

  const handleTopicSubmit = (selectedTopic: string, mcqQuestions: MCQQuestion[]) => {
    setTopic(selectedTopic);
    setQuestions(mcqQuestions);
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

  return (
    <div className="App">
      <header className="App-header">
        <h1>🧠 Knowledge Assessment Platform</h1>
        <p>Test your knowledge and get personalized study materials</p>
      </header>
      
      <main className="App-main">
        {currentState === 'input' && (
          <TopicInput onTopicSubmit={handleTopicSubmit} />
        )}
        
        {currentState === 'quiz' && (
          <QuizInterface 
            topic={topic}
            questions={questions}
            onQuizComplete={handleQuizComplete}
          />
        )}
        
        {currentState === 'results' && results && (
          <ResultsPage 
            results={results}
            topic={topic}
            onRestart={handleRestart}
          />
        )}
      </main>
    </div>
  );
}

export default App;