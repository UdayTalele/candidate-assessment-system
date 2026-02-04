import React, { useState } from 'react';
import { generateMCQ } from '../api';
import { MCQQuestion } from '../types';
import './TopicInput.css';

interface TopicInputProps {
  onTopicSubmit: (topic: string, questions: MCQQuestion[], sessionKey?: string, timerDuration?: number) => void;
}

const TopicInput: React.FC<TopicInputProps> = ({ onTopicSubmit }) => {
  const [topic, setTopic] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    setLoading(true);
    setError('');

    try {
      const response = await generateMCQ(topic.trim());
      onTopicSubmit(topic.trim(), response.questions, response.session_key, response.timer_duration);
    } catch (err) {
      setError('Failed to generate questions. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const popularTopics = [
    { name: 'JavaScript', icon: '🟨' },
    { name: 'Python', icon: '🐍' },
    { name: 'React', icon: '⚛️' },
    { name: 'Machine Learning', icon: '🤖' },
    { name: 'DevOps', icon: '🔧' },
    { name: 'Data Science', icon: '📊' }
  ];

  return (
    <div className="topic-input-container">
      <div className="topic-input-card">
        <div className="topic-header">
          <div className="topic-icon">🎯</div>
          <h2>Select Assessment Topic</h2>
          <p>Choose your technical domain for comprehensive evaluation</p>
        </div>

        <form onSubmit={handleSubmit} className="topic-form">
          <div className="input-wrapper">
            <div className="input-group">
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Enter any topic (e.g., JavaScript, Python, AI)"
                disabled={loading}
                required
                className="topic-input-field"
              />
              <button 
                type="submit" 
                disabled={loading || !topic.trim()}
                className="start-btn"
              >
                {loading ? (
                  <>
                    <div className="loading-spinner"></div>
                    Getting the quiz ready...
                  </>
                ) : (
                  <>
                    🚀 Start Assessment
                  </>
                )}
              </button>
            </div>
          </div>
        </form>

        {error && (
          <div className="error-message">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        <div className="popular-topics">
          <h3>Popular Topics</h3>
          <div className="topics-grid">
            {popularTopics.map((topicItem, index) => (
              <button
                key={index}
                onClick={() => setTopic(topicItem.name)}
                className="topic-chip"
                style={{ animationDelay: `${index * 0.1}s` }}
                disabled={loading}
              >
                <span className="topic-chip-icon">{topicItem.icon}</span>
                <span>{topicItem.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="features-preview">
          <div className="feature-item">
            <span className="feature-icon">📝</span>
            <span>25 Technical Questions</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">🎯</span>
            <span>AI-Powered Evaluation</span>
          </div>
          <div className="feature-item">
            <span className="feature-icon">📈</span>
            <span>Detailed Performance Report</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopicInput;