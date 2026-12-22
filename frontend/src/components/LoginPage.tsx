import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './LoginPage.css';

const LoginPage: React.FC = () => {
  const { signUp, login } = useAuth();
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [signUpData, setSignUpData] = useState({
    username: '',
    email: '',
    password: ''
  });

  const [loginData, setLoginData] = useState({
    username: '',
    password: '',
    role: 'user' as 'user' | 'admin'
  });

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await signUp(signUpData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(loginData);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1>🎯 Candidate Assessment Platform</h1>
            <p>AI-Powered Technical Evaluation System</p>
          </div>

          <div className="auth-toggle">
            <button 
              className={!isSignUp ? 'active' : ''}
              onClick={() => setIsSignUp(false)}
            >
              Login
            </button>
            <button 
              className={isSignUp ? 'active' : ''}
              onClick={() => setIsSignUp(true)}
            >
              Sign Up
            </button>
          </div>

          {error && <div className="error-message">{error}</div>}

          {isSignUp ? (
            <form onSubmit={handleSignUp} className="auth-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Username"
                  value={signUpData.username}
                  onChange={(e) => setSignUpData({...signUpData, username: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="email"
                  placeholder="Email"
                  value={signUpData.email}
                  onChange={(e) => setSignUpData({...signUpData, email: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={signUpData.password}
                  onChange={(e) => setSignUpData({...signUpData, password: e.target.value})}
                  required
                />
              </div>
              <button type="submit" disabled={loading} className="auth-button">
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="auth-form">
              <div className="form-group">
                <input
                  type="text"
                  placeholder="Username"
                  value={loginData.username}
                  onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <input
                  type="password"
                  placeholder="Password"
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  required
                />
              </div>
              <div className="role-selector">
                <div className="role-label">Login as:</div>
                <div className="role-buttons">
                  <button
                    type="button"
                    className={`role-btn ${loginData.role === 'user' ? 'active' : ''}`}
                    onClick={() => setLoginData({...loginData, role: 'user'})}
                  >
                    <span className="role-icon">👤</span>
                    <span>User</span>
                  </button>
                  <button
                    type="button"
                    className={`role-btn ${loginData.role === 'admin' ? 'active' : ''}`}
                    onClick={() => setLoginData({...loginData, role: 'admin'})}
                  >
                    <span className="role-icon">👑</span>
                    <span>Admin</span>
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading} className="auth-button">
                {loading ? 'Logging in...' : 'Login'}
              </button>
            </form>
          )}

          <div className="features">
            <div className="feature">
              <span>📊</span>
              <span>Track Progress</span>
            </div>
            <div className="feature">
              <span>🎯</span>
              <span>AI Assessment</span>
            </div>
            <div className="feature">
              <span>📚</span>
              <span>Study Materials</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;