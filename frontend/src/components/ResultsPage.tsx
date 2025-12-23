import React, { useEffect, useState } from 'react';
import { addDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { AssessmentResult } from '../types';
import './ResultsPage.css';

interface ResultsPageProps {
  results: AssessmentResult;
  topic: string;
  onRestart: () => void;
}

const ResultsPage: React.FC<ResultsPageProps> = ({ results, topic, onRestart }) => {
  const { user } = useAuth();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const saveQuizResult = async () => {
      if (user && !saved) {
        try {
          console.log('Attempting to save quiz result for user:', user.username);
          
          // Simple duplicate check - look for exact same user+topic+score in last 5 minutes
          const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
          const existingQuery = query(
            collection(db, 'quiz_results'),
            where('userId', '==', user.uid),
            where('topic', '==', topic),
            where('score', '==', results.score)
          );
          
          const existingDocs = await getDocs(existingQuery);
          
          // Check if any recent duplicate exists
          const recentDuplicate = existingDocs.docs.find(doc => {
            const data = doc.data();
            const docTime = data.completedAt?.toDate() || new Date(0);
            return docTime > fiveMinutesAgo;
          });
          
          if (!recentDuplicate) {
            console.log('No recent duplicate found, saving quiz result');
            await addDoc(collection(db, 'quiz_results'), {
              userId: user.uid,
              username: user.username,
              topic: topic,
              score: results.score,
              total: results.total,
              percentage: results.percentage,
              level: results.level,
              message: results.message,
              studyMaterials: results.study_materials,
              candidateProfile: results.candidate_profile,
              completedAt: new Date()
            });
            console.log('Quiz result saved successfully');
          } else {
            console.log('Recent duplicate found, skipping save');
          }
          
          setSaved(true);
        } catch (error) {
          console.error('Error saving quiz result:', error);
        }
      }
    };

    saveQuizResult();
  }, [user, results, topic, saved]);
  
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'EXCELLENT': return '#4CAF50';
      case 'AVERAGE': return '#FF9800';
      case 'BEGINNER': return '#2196F3';
      default: return '#666';
    }
  };

  return (
    <div className="results-page-fullscreen">
      {/* Home Button */}
      <button className="home-button-top" onClick={onRestart} title="Go to Homepage">
        🏠 Home
      </button>

      <div className="results-content-wrapper">
        <div className="results-header-section">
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

      <div className="actions-bottom">
        <button onClick={onRestart} className="restart-btn">
          🔄 Take Another Assessment
        </button>
      </div>
      </div>
    </div>
  );
};

export default ResultsPage;