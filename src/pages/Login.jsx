import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Login.css';

const Login = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [username, setUsername] = useState(!isLoginMode ? '' : 'user');
  const [password, setPassword] = useState(!isLoginMode ? '' : 'password');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const { login, signup, isAuthenticated } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  // Adjust default values based on mode simply
  useEffect(() => {
    if (isLoginMode) {
      setUsername('user');
      setPassword('password');
    } else {
      setUsername('');
      setPassword('');
    }
    setError('');
    setSuccessMsg('');
  }, [isLoginMode]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!username || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (isLoginMode) {
      const { success, message, user } = login(username, password);

      if (!success) {
        setError(message || 'Login failed');
      } else {
        if (from === '/' || from === '/welcome') {
          if (user?.role === 'admin') {
            navigate('/admin', { replace: true });
          } else {
            navigate('/products', { replace: true });
          }
        } else {
          navigate(from, { replace: true });
        }
      }
    } else {
      // Sign up flow
      const { success, message } = signup(username, password);
      if (!success) {
        setError(message || 'Signup failed');
      } else {
        setSuccessMsg('Account created successfully! Please log in.');
        setIsLoginMode(true);
      }
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h2 className="text-gradient">
            {isLoginMode ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="login-subtitle">
            {isLoginMode ? 'Sign in to your account' : 'Sign up to start shopping'}
          </p>
        </div>

        {error && <div className="login-error">{error}</div>}
        {successMsg && <div className="login-success">{successMsg}</div>}

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="form-input"
            />
          </div>

          {isLoginMode && (
            <div className="demo-credentials">
              <p><strong>Demo Credentials:</strong></p>
              <p>Admin: admin / password</p>
              <p>User: user / password</p>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-submit">
            {isLoginMode ? 'Sign In' : 'Sign Up'}
          </button>
        </form>

        <div className="auth-switch">
          <p>
            {isLoginMode ? "Don't have an account? " : "Already have an account? "}
            <button
              className="auth-switch-btn"
              onClick={() => setIsLoginMode(!isLoginMode)}
            >
              {isLoginMode ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;