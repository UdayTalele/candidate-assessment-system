import React, { useState, useEffect } from 'react';
import { collection, getDocs, query, orderBy, onSnapshot, doc, deleteDoc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../contexts/AuthContext';
import { getTimerSettings, updateTimerSettings } from '../api';
import OverviewSection from './admin/OverviewSection';
import UsersSection from './admin/UsersSection';
import AnalyticsSection from './admin/AnalyticsSection';
import './AdminDashboard.css';

interface StudyMaterials {
  resources?: string[];
  recommendations?: string[];
}

interface CandidateProfile {
  strongest_skills?: string[];
  skill_gaps?: string[];
  experience_level?: string;
  overall_assessment?: string;
}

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
  studyMaterials?: StudyMaterials;
  candidateProfile?: CandidateProfile;
}

export interface UserData {
  uid: string;
  username: string;
  email: string;
  role: string;
  createdAt: Date;
  quizResults: QuizResult[];
}

const AdminDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [users, setUsers] = useState<UserData[]>([]);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);
  const [selectedQuiz, setSelectedQuiz] = useState<QuizResult | null>(null);
  const [showUserDetail, setShowUserDetail] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'analytics' | 'settings'>('overview');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<{type: 'single' | 'all', quizId?: string} | null>(null);
  const [timerDuration, setTimerDuration] = useState<number>(30);
  const [savingTimer, setSavingTimer] = useState(false);

  useEffect(() => {
    fetchUsers();
    loadTimerSettings();
  }, []);

  const loadTimerSettings = async () => {
    try {
      const settings = await getTimerSettings();
      setTimerDuration(settings.duration_minutes);
    } catch (error) {
      console.error('Error loading timer settings:', error);
    }
  };

  const handleTimerUpdate = async () => {
    setSavingTimer(true);
    try {
      await updateTimerSettings(timerDuration);
    } catch (error) {
      console.error('Error updating timer settings:', error);
    } finally {
      setSavingTimer(false);
    }
  };

  const fetchUsers = async () => {
    setRefreshing(true);
    try {
      const usersQuery = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
      const usersSnapshot = await getDocs(usersQuery);
      
      // Fetch all quiz results once
      const quizQuery = query(
        collection(db, 'quiz_results'), 
        orderBy('completedAt', 'desc')
      );
      const quizSnapshot = await getDocs(quizQuery);
      
      // Optimize: Group quiz results by userId
      const quizResultsByUser = new Map<string, any[]>();
      quizSnapshot.docs.forEach(doc => {
        const quizData = doc.data();
        if (!quizResultsByUser.has(quizData.userId)) {
          quizResultsByUser.set(quizData.userId, []);
        }
        quizResultsByUser.get(quizData.userId)!.push({ id: doc.id, ...quizData });
      });
      
      const usersData: UserData[] = [];
      
      for (const userDoc of usersSnapshot.docs) {
        const userData = userDoc.data();
        
        // Skip admin users - only show regular users
        if (userData.role === 'admin') {
          continue;
        }
        
        // Get quiz results for this user and remove duplicates
        const userQuizResults = quizResultsByUser.get(userData.uid) || [];
        const quizResults: QuizResult[] = [];
        const seenQuizzes = new Set<string>();
        
        userQuizResults.forEach(quizData => {
          // Create a unique key to identify duplicates
          const completedAtMillis = quizData.completedAt?.toMillis?.() || 0;
          const quizKey = `${quizData.userId}-${quizData.topic}-${completedAtMillis}`;
          
          if (!seenQuizzes.has(quizKey)) {
            seenQuizzes.add(quizKey);
            
            // Safe date conversion
            let completedAt: Date;
            try {
              completedAt = quizData.completedAt?.toDate?.() || new Date();
            } catch {
              completedAt = new Date();
            }
            
            quizResults.push({
              id: quizData.id,
              userId: quizData.userId,
              username: quizData.username,
              topic: quizData.topic,
              score: quizData.score,
              total: quizData.total,
              percentage: quizData.percentage,
              level: quizData.level,
              completedAt,
              studyMaterials: quizData.studyMaterials,
              candidateProfile: quizData.candidateProfile
            });
          }
        });
        
        // Safe date conversion
        let createdAt: Date;
        try {
          createdAt = userData.createdAt?.toDate?.() || new Date();
        } catch {
          createdAt = new Date();
        }
        
        usersData.push({
          uid: userData.uid,
          username: userData.username,
          email: userData.email,
          role: userData.role,
          createdAt,
          quizResults
        });
      }
      
      setUsers(usersData);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      // Add a small delay to show the loading effect
      setTimeout(() => {
        setLoading(false);
        setRefreshing(false);
      }, 500);
    }
  };

  const handleUserClick = (userData: UserData) => {
    setSelectedUser(userData);
    setShowUserDetail(true);
  };

  const handleBackToList = () => {
    setShowUserDetail(false);
    setSelectedUser(null);
    setSelectedQuiz(null);
  };

  const handleQuizClick = (quiz: QuizResult) => {
    setSelectedQuiz(quiz);
  };

  const handleBackToUser = () => {
    setSelectedQuiz(null);
  };

  const deleteQuiz = async (quizId: string) => {
    setDeleteTarget({type: 'single', quizId});
    setShowDeleteModal(true);
  };

  const deleteAllUserQuizzes = async () => {
    if (!selectedUser || selectedUser.quizResults.length === 0) return;
    setDeleteTarget({type: 'all'});
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget || !selectedUser) return;
    
    try {
      if (deleteTarget.type === 'single' && deleteTarget.quizId) {
        // Delete from Firebase
        await deleteDoc(doc(db, 'quiz_results', deleteTarget.quizId));
        
        // Update selectedUser state
        const updatedQuizResults = selectedUser.quizResults.filter(quiz => quiz.id !== deleteTarget.quizId);
        const updatedUser = {
          ...selectedUser,
          quizResults: updatedQuizResults
        };
        setSelectedUser(updatedUser);
        
        // Update users array state
        setUsers(prevUsers => 
          prevUsers.map(user => 
            user.uid === selectedUser.uid 
              ? { ...user, quizResults: updatedQuizResults }
              : user
          )
        );
      } else if (deleteTarget.type === 'all') {
        // Delete all quizzes from Firebase
        const deletePromises = selectedUser.quizResults.map(quiz => 
          deleteDoc(doc(db, 'quiz_results', quiz.id))
        );
        await Promise.all(deletePromises);
        
        // Update selectedUser state
        const updatedUser = {
          ...selectedUser,
          quizResults: []
        };
        setSelectedUser(updatedUser);
        
        // Update users array state
        setUsers(prevUsers => 
          prevUsers.map(user => 
            user.uid === selectedUser.uid 
              ? { ...user, quizResults: [] }
              : user
          )
        );
      }
    } catch (error) {
      console.error('Error deleting quiz:', error);
    }
    
    setShowDeleteModal(false);
    setDeleteTarget(null);
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setDeleteTarget(null);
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
                ← Back
              </button>
              <div className="user-detail-avatar-large">
                {selectedUser.username.charAt(0).toUpperCase()}
              </div>
              <div className="user-detail-info">
                <h1>{selectedUser.username}</h1>
                <p>{selectedUser.email}</p>
                {selectedUser.quizResults.length > 0 && (
                  <button 
                    className="delete-all-btn"
                    onClick={deleteAllUserQuizzes}
                  >
                    🗑️ Delete All Quizzes
                  </button>
                )}
              </div>
              <div className="user-detail-stats">
                <span className="total-quizzes">{selectedUser.quizResults.length}</span>
                <span className="stats-label">Total Quizzes</span>
              </div>
            </div>

            {selectedQuiz ? (
              <div className="quiz-detail-view">
                <div className="quiz-detail-header">
                  <button className="back-button" onClick={handleBackToUser}>
                    ← Back to {selectedUser.username}
                  </button>
                  <div className="quiz-detail-info">
                    <h2>{selectedQuiz.topic} Assessment</h2>
                    <p>{selectedQuiz.completedAt.toLocaleDateString()} at {selectedQuiz.completedAt.toLocaleTimeString()}</p>
                  </div>
                  <div className="quiz-score-display">
                    <span className={`quiz-score ${selectedQuiz.percentage >= 50 ? 'high' : 'low'}`}>
                      {selectedQuiz.percentage.toFixed(0)}%
                    </span>
                  </div>
                </div>

                <div className="quiz-assessment-content">
                  {selectedQuiz.candidateProfile && (
                    <>
                      <div className="assessment-section">
                        <h3>Strongest Skills</h3>
                        <div className="skills-list">
                          {selectedQuiz.candidateProfile.strongest_skills?.map((skill, idx) => (
                            <span key={idx} className="skill-tag">{skill}</span>
                          ))}
                        </div>
                      </div>

                      <div className="assessment-section">
                        <h3>Experience Level</h3>
                        <div className="experience-badge">
                          {selectedQuiz.candidateProfile.experience_level}
                        </div>
                      </div>

                      <div className="assessment-section">
                        <h3>Areas for Improvement</h3>
                        <div className="improvement-list">
                          {selectedQuiz.candidateProfile.skill_gaps?.map((gap, idx) => (
                            <div key={idx} className="improvement-item">
                              <span className="improvement-bullet">•</span>
                              <span>{gap}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="assessment-section full-width">
                        <h3>Overall Assessment</h3>
                        <p className="assessment-summary">
                          {selectedQuiz.candidateProfile.overall_assessment}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            ) : (
              <div className="quiz-history-grid">
                {selectedUser.quizResults.length === 0 ? (
                  <div className="no-quizzes-message">
                    <div className="no-quiz-icon">📝</div>
                    <h3>No Quizzes Taken Yet</h3>
                    <p>This user hasn't completed any assessments.</p>
                  </div>
                ) : (
                  selectedUser.quizResults.map((result, index) => (
                    <div key={result.id} className="quiz-detail-card">
                      <button 
                        className="delete-quiz-btn"
                        onClick={() => deleteQuiz(result.id)}
                        title="Delete this quiz"
                      >
                        🗑️
                      </button>
                      <div className="quiz-info">
                        <h3 className="quiz-subject">{result.topic}</h3>
                        <p className="quiz-date">{result.completedAt.toLocaleDateString()} at {result.completedAt.toLocaleTimeString()}</p>
                      </div>
                      <div className={`quiz-score ${result.percentage >= 50 ? 'high' : 'low'}`}>
                        {result.percentage.toFixed(0)}%
                      </div>
                      <button 
                        className="view-result-btn"
                        onClick={() => handleQuizClick(result)}
                      >
                        View Result
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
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
              <div className="admin-header-right">
                <div className="admin-info">
                  <span className="admin-name">{user?.username || 'Admin'}</span>
                  <span className="admin-email">{user?.email || 'admin@example.com'}</span>
                </div>
                <div className="admin-profile">
                  {user?.username?.charAt(0).toUpperCase() || 'A'}
                </div>
                <button className="logout-btn" onClick={logout}>
                  Logout
                </button>
              </div>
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
              className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              ⚙️ Settings
            </button>
            <button 
              className="nav-btn refresh-btn"
              onClick={fetchUsers}
              disabled={refreshing}
            >
              {refreshing ? (
                <>
                  <div className="refresh-spinner"></div>
                  Refreshing...
                </>
              ) : (
                '🔄 Refresh'
              )}
            </button>
          </nav>

          <main className="admin-main">
            {activeTab === 'overview' && (
              <OverviewSection users={users} />
            )}

            {activeTab === 'users' && (
              <UsersSection users={users} onUserClick={handleUserClick} />
            )}

            {activeTab === 'analytics' && (
              <AnalyticsSection />
            )}

            {activeTab === 'settings' && (
              <div className="settings-section">
                <h2>Quiz Settings</h2>
                <div className="settings-card">
                  <div className="setting-item">
                    <div className="setting-info">
                      <h3>Quiz Timer Duration</h3>
                      <p>Set the time limit for all quiz assessments (in minutes)</p>
                    </div>
                    <div className="setting-control">
                      <input
                        type="number"
                        min="5"
                        max="180"
                        value={timerDuration}
                        onChange={(e) => setTimerDuration(parseInt(e.target.value) || 30)}
                        className="timer-input"
                      />
                      <span className="timer-unit">minutes</span>
                      <button
                        onClick={handleTimerUpdate}
                        disabled={savingTimer}
                        className="save-timer-btn"
                      >
                        {savingTimer ? 'Saving...' : 'Save'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Confirm Deletion</h3>
            <p>
              {deleteTarget?.type === 'single' 
                ? 'Are you sure you want to delete this quiz?' 
                : `Are you sure you want to delete all ${selectedUser?.quizResults.length} quizzes for ${selectedUser?.username}?`
              }
            </p>
            <div className="modal-buttons">
              <button className="modal-btn cancel-btn" onClick={handleCancelDelete}>
                Cancel
              </button>
              <button className="modal-btn confirm-btn" onClick={handleConfirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;