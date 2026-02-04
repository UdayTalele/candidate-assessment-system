import React from 'react';
import { UserData } from '../AdminDashboard';

interface OverviewSectionProps {
  users: UserData[];
}

const OverviewSection: React.FC<OverviewSectionProps> = ({ users }) => {
  const getTotalQuizzes = () => {
    return users.reduce((total, user) => total + user.quizResults.length, 0);
  };

  const getAverageScore = () => {
    const allResults = users.flatMap(user => user.quizResults);
    if (allResults.length === 0) return 0;
    return allResults.reduce((sum, result) => sum + result.percentage, 0) / allResults.length;
  };

  return (
    <div className="overview-section">
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{users.length}</h3>
            <p>Active Users</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📝</div>
          <div className="stat-content">
            <h3>{getTotalQuizzes()}</h3>
            <p>Quizzes Taken</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <h3>{getAverageScore().toFixed(1)}%</h3>
            <p>Average Score</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-content">
            <h3>1</h3>
            <p>Admins</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewSection;