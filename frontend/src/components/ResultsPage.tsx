import React from 'react';
import { AssessmentResult } from '../types';

interface ResultsPageProps {
  results: AssessmentResult;
  topic: string;
  onRestart: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ results, topic, onRestart }) => {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'EXCELLENT': return '#4CAF50';
      case 'AVERAGE': return '#FF9800';
      case 'BEGINNER': return '#2196F3';
      default: return '#666';
    }
  };

  return (
    <div className="results-page">
      <div className="results-header">
        <h2>Assessment Results: {topic}</h2>
        <div className="score-display">
          <div className="score-circle" style={{ borderColor: getLevelColor(results.level) }}>
            <span className="score">{results.score}/{results.total}</span>
            <span className="percentage">{results.percentage.toFixed(1)}%</span>
          </div>
          <div className="level-badge" style={{ backgroundColor: getLevelColor(results.level) }}>
            {results.level}
          </div>
        </div>
        <p className="message">{results.message}</p>
      </div>

      {results.candidate_profile && (
        <div className="candidate-profile">
          <h3>🎯 Candidate Skills Assessment</h3>
          
          <div className="profile-grid">
            <div className="profile-section">
              <h4>💪 Strongest Skills</h4>
              <div className="skills-list">
                {results.candidate_profile.strongest_skills.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="profile-section">
              <h4>📊 Experience Level</h4>
              <div className="experience-badge">{results.candidate_profile.experience_level}</div>
            </div>

            <div className="profile-section">
              <h4>🔧 Areas for Improvement</h4>
              <ul className="gaps-list">
                {results.candidate_profile.skill_gaps.map((gap, index) => (
                  <li key={index}>{gap}</li>
                ))}
              </ul>
            </div>

            <div className="profile-section full-width">
              <h4>📋 Overall Assessment</h4>
              <p className="assessment-summary">{results.candidate_profile.overall_assessment}</p>
            </div>
          </div>
        </div>
      )}

      <div className="study-materials">
        <h3>📚 Recommended Study Materials</h3>
        
        <div className="materials-grid">
          <div className="material-section">
            <h4>🎥 YouTube Channels</h4>
            <ul>
              {results.study_materials.youtube_channels.map((channel, index) => (
                <li key={index}>{channel}</li>
              ))}
            </ul>
          </div>

          <div className="material-section">
            <h4>🎓 Free Courses</h4>
            <ul>
              {results.study_materials.free_courses.map((course, index) => (
                <li key={index}>{course}</li>
              ))}
            </ul>
          </div>

          <div className="material-section">
            <h4>📖 Reference Books</h4>
            <ul>
              {results.study_materials.reference_books.map((book, index) => (
                <li key={index}>{book}</li>
              ))}
            </ul>
          </div>

          <div className="material-section">
            <h4>🌐 Websites</h4>
            <ul>
              {results.study_materials.websites.map((website, index) => (
                <li key={index}>{website}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="actions">
        <button onClick={onRestart} className="restart-btn">
          Take Another Assessment
        </button>
      </div>
    </div>
  );
};

export default ResultsPage;