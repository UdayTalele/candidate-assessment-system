import React, { useState } from 'react';
import { generateMCQ } from '../api';
import { MCQQuestion } from '../types';

interface TopicInputProps {
  onTopicSubmit: (topic: string, questions: MCQQuestion[]) => void;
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
      onTopicSubmit(topic.trim(), response.questions);
    } catch (err) {
      setError('Failed to generate questions. Please try again.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="topic-input">
      <h2>What would you like to learn about?</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Enter a topic (e.g., JavaScript, Python, Machine Learning)"
            disabled={loading}
            required
          />
          <button type="submit" disabled={loading || !topic.trim()}>
            {loading ? 'Generating Questions...' : 'Start Assessment'}
          </button>
        </div>
      </form>
      {error && <p className="error">{error}</p>}
    </div>
  );
};

export default TopicInput;