import React from 'react';
import { useAuth } from '../contexts/AuthContext';

const UserProfile: React.FC = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="user-profile">
      <div className="user-avatar">
        {user.username.charAt(0).toUpperCase()}
      </div>
      <div className="user-info">
        <span className="user-name">{user.username}</span>
        <span className="user-email">{user.email}</span>
        <span className="user-role" style={{color: user.role === 'admin' ? '#f59e0b' : '#10b981'}}>
          {user.role === 'admin' ? '👑 Admin' : '👤 User'}
        </span>
      </div>
      <button onClick={logout} className="logout-btn">
        Logout
      </button>
    </div>
  );
};

export default UserProfile;