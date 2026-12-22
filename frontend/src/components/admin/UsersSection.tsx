import React from 'react';
import { UserData } from '../AdminDashboard';

interface UsersSectionProps {
  users: UserData[];
  onUserClick: (userData: UserData) => void;
}

const UsersSection: React.FC<UsersSectionProps> = ({ users, onUserClick }) => {
  return (
    <div className="users-section">
      <div className="users-list-full">
        <h2>Users ({users.length})</h2>
        <div className="users-grid">
          {users.map((userData) => (
            <div 
              key={userData.uid}
              className="user-card-grid"
              onClick={() => onUserClick(userData)}
            >
              <div className="user-avatar">
                {userData.username.charAt(0).toUpperCase()}
              </div>
              <div className="user-info">
                <h3>{userData.username}</h3>
                <p>{userData.email}</p>
              </div>
              <div className="user-stats">
                <div className="stat">
                  <span className="stat-number">{userData.quizResults.length}</span>
                  <span className="stat-label">Quizzes</span>
                </div>
                <div className="stat">
                  <span className="stat-number">
                    {userData.quizResults.length > 0 
                      ? (userData.quizResults.reduce((sum, r) => sum + r.percentage, 0) / userData.quizResults.length).toFixed(0)
                      : 0}%
                  </span>
                  <span className="stat-label">Avg Score</span>
                </div>
              </div>
              <div className="view-profile-cue">
                View Profile →
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UsersSection;