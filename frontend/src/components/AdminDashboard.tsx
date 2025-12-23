import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import UserProfile from './UserProfile';
import './AdminDashboard.css';

interface QuizResult {
  id: string;
  userId: string;
  username: string;
  topic: string;
  score: number;
  total: number;
  percentage: number;
  level: string;
  completedAt: Date;
  studyMaterials?: any;
  candidateProfile?: any;
}

interface UserData {
  uid: string;
  username: string;
  email: string;
  role: string;
  createdAt: Date;
  quizResults: QuizResult[];
}

const AdminDashboard: React.FC = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState<UserData[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [showUserDetail, setShowUserDetail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'analytics'>('overview');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      console.log('Fetching users...');
      const usersQuery = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
      const usersSnapshot = await getDocs(usersQuery);
      console.log('Found users:', usersSnapshot.size);
      
      // Fetch all quiz results once
      const quizQuery = query(
        collection(db, 'quiz_results'), 
        orderBy('completedAt', 'desc')
      );
      const quizSnapshot = await getDocs(quizQuery);
      console.log('Total quiz results in database:', quizSnapshot.size);
      
      const usersData: UserData[] = [];
      
      for (const userDoc of usersSnapshot.docs) {
        const userData = userDoc.data();
        
        // Skip admin users - only show regular users
        if (userData.role === 'admin') {
          console.log('Skipping admin user:', userData.username);
          continue;
        }
        
        console.log('Processing user:', userData.username, 'with UID:', userData.uid);
        
        // Filter quiz results for this specific user only and remove duplicates
        const quizResults: QuizResult[] = [];
        const seenQuizzes = new Set<string>();
        
        quizSnapshot.docs.forEach(doc => {
          const quizData = doc.data();
          // Only add quiz results that belong to this specific user
          if (quizData.userId === userData.uid) {
            // Create a unique key to identify duplicates (userId + topic + completedAt)
            const quizKey = `${quizData.userId}-${quizData.topic}-${quizData.completedAt?.toMillis()}`;
            
            if (!seenQuizzes.has(quizKey)) {
              seenQuizzes.add(quizKey);
              console.log('Found unique quiz for user', userData.username, ':', quizData.topic);
              quizResults.push({
                id: doc.id,
                userId: quizData.userId,
                username: quizData.username,
                topic: quizData.topic,
                score: quizData.score,
                total: quizData.total,
                percentage: quizData.percentage,
                level: quizData.level,
                completedAt: quizData.completedAt.toDate(),
                studyMaterials: quizData.studyMaterials,
                candidateProfile: quizData.candidateProfile
              });
            } else {
              console.log('Skipping duplicate quiz for user', userData.username, ':', quizData.topic);
            }
          }
        });
        
        console.log('User', userData.username, 'has', quizResults.length, 'quiz results');
        
        usersData.push({
          uid: userData.uid,
          username: userData.username,
          email: userData.email,
          role: userData.role,
          createdAt: userData.createdAt.toDate(),
          quizResults
        });
      }
      
      console.log('Final users data:', usersData);
      setUsers(usersData);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUserClick = (userData: UserData) => {
    setSelectedUser(userData);
    setShowUserDetail(true);
  };

  const handleBackToList = () => {
    setShowUserDetail(false);
    setSelectedUser(null);
  };

  const getTotalQuizzes = () => {
    return users.reduce((total, user) => total + user.quizResults.length, 0);
  };

  const getAverageScore = () => {
    const allResults = users.flatMap(user => user.quizResults);
    if (allResults.length === 0) return 0;
    return allResults.reduce((sum, result) => sum + result.percentage, 0) / allResults.length;
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      {/* Full-page User Detail View */}
      {showUserDetail && selectedUser && (
        <div className="user-detail-overlay">
          <div className="user-detail-page">
            <div className="user-detail-header">
              <button className="back-button" onClick={handleBackToList}>
                ← Back to Users
              </button>
              <div className="user-detail-title">
                <div className="user-detail-avatar-large">
                  {selectedUser.username.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1>{selectedUser.username}</h1>
                  <p>{selectedUser.email}</p>
                  <span className="user-detail-stats">
                    {selectedUser.quizResults.length} Quizzes Completed
                  </span>
                </div>
              </div>
            </div>

            <div className="quiz-history-grid">
              {selectedUser.quizResults.length === 0 ? (
                <div className="no-quizzes-message">
                  <div className="no-quiz-icon">📝</div>
                  <h3>No Quizzes Taken Yet</h3>
                  <p>This user hasn't completed any assessments.</p>
                </div>
              ) : (
                selectedUser.quizResults.map((result, index) => (
                  <div key={result.id} className="quiz-detail-card" style={{animationDelay: `${index * 0.1}s`}}>
                    {/* Quiz Header */}
                    <div className="quiz-detail-header">
                      <div className="quiz-topic-section">
                        <h3>{result.topic}</h3>
                        <span className={`quiz-level-badge ${result.level.toLowerCase()}`}>
                          {result.level}
                        </span>
                      </div>
                      <div className="quiz-date-section">
                        <span className="date-text">📅 {result.completedAt.toLocaleDateString()}</span>
                        <span className="time-text">🕒 {result.completedAt.toLocaleTimeString()}</span>
                      </div>
                    </div>

                    {/* Score Section */}
                    <div className="quiz-score-section">
                      <div className="score-display-large">
                        <div className="score-circle-large">
                          <span className="score-number">{result.score}</span>
                          <span className="score-divider">/</span>
                          <span className="score-total">{result.total}</span>
                        </div>
                        <div className="percentage-large">
                          <span className="percentage-number">{result.percentage}%</span>
                          <span className="percentage-label">Overall Score</span>
                        </div>
                      </div>
                    </div>

                    {/* Candidate Assessment Section */}
                    {result.candidateProfile && (
                      <div className="candidate-assessment">
                        <h4 className="assessment-title">🎯 Candidate Assessment</h4>
                        
                        <div className="assessment-grid">
                          {/* Strongest Skills */}
                          <div className="assessment-section skills-section">
                            <div className="section-header">
                              <span className="section-icon">💪</span>
                              <h5>Strongest Skills</h5>
                            </div>
                            <div className="skills-container">
                              {result.candidateProfile.strongest_skills && result.candidateProfile.strongest_skills.length > 0 ? (
                                result.candidateProfile.strongest_skills.map((skill: string, idx: number) => (
                                  <span key={idx} className="skill-tag" style={{animationDelay: `${idx * 0.1}s`}}>
                                    {skill}
                                  </span>
                                ))
                              ) : (
                                <span className="no-data">No skills data available</span>
                              )}
                            </div>
                          </div>

                          {/* Experience Level */}
                          <div className="assessment-section experience-section">
                            <div className="section-header">
                              <span className="section-icon">📊</span>
                              <h5>Experience Level</h5>
                            </div>
                            <div className="experience-badge">
                              {result.candidateProfile.experience_level}
                            </div>
                          </div>

                          {/* Job Role Suitability */}
                          <div className="assessment-section job-role-section">
                            <div className="section-header">
                              <span className="section-icon">💼</span>
                              <h5>Suitable Job Role</h5>
                            </div>
                            <div className="job-role-display">
                              {result.level === 'EXCELLENT' ? 'Senior Developer' : 
                               result.level === 'AVERAGE' ? 'Mid-Level Developer' : 
                               'Junior Developer'}
                            </div>
                          </div>

                          {/* Areas for Improvement */}
                          <div className="assessment-section improvement-section">
                            <div className="section-header">
                              <span className="section-icon">🔧</span>
                              <h5>Areas for Improvement</h5>
                            </div>
                            <div className="improvement-list">
                              {result.candidateProfile.skill_gaps && result.candidateProfile.skill_gaps.length > 0 ? (
                                result.candidateProfile.skill_gaps.map((gap: string, idx: number) => (
                                  <div key={idx} className="improvement-item" style={{animationDelay: `${idx * 0.1}s`}}>
                                    <span className="improvement-bullet">•</span>
                                    <span>{gap}</span>
                                  </div>
                                ))
                              ) : (
                                <span className="no-data">No improvement areas identified</span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Overall Assessment */}
                        {result.candidateProfile.overall_assessment && (
                          <div className="overall-assessment">
                            <div className="section-header">
                              <span className="section-icon">📋</span>
                              <h5>Overall Assessment</h5>
                            </div>
                            <p className="assessment-summary">
                              {result.candidateProfile.overall_assessment}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Regular Dashboard View */}
      {!showUserDetail && (
        <>
          <header className="admin-header">
            <div className="admin-header-content">
              <div className="admin-title">
                <h1>👑 Admin Dashboard</h1>
                <p>Manage users and view assessment analytics</p>
              </div>
              <UserProfile />
            </div>
          </header>

          <nav className="admin-nav">
            <button 
              className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              📊 Overview
            </button>
            <button 
              className={`nav-btn ${activeTab === 'users' ? 'active' : ''}`}
              onClick={() => setActiveTab('users')}
            >
              👥 Users
            </button>
            <button 
              className={`nav-btn ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              📈 Analytics
            </button>
            <button 
              className="nav-btn refresh-btn"
              onClick={fetchUsers}
              disabled={loading}
            >
              🔄 Refresh
            </button>
          </nav>

          <main className="admin-main">
            {activeTab === 'overview' && (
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
            )}

            {activeTab === 'users' && (
              <div className="users-section">
                <div className="users-list-full">
                  <h2>Users ({users.length})</h2>
                  <div className="users-grid">
                    {users.map((userData) => (
                      <div 
                        key={userData.uid}
                        className="user-card-grid"
                        onClick={() => handleUserClick(userData)}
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
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="analytics-section">
                <h2>Analytics Coming Soon</h2>
                <p>Advanced analytics and reporting features will be available here.</p>
              </div>
            )}
          </main>
        </>
      )}
    </div>
  );
};

export default AdminDashboard;