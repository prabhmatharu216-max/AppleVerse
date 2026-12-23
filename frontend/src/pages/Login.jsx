import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Lock,
  Mail,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
  X,
  Info
} from 'lucide-react';

import { useAuth } from '../context/AuthContext.jsx';
import './Auth.css';

import appleLogo from '../assets/images/dashboard/apple-logo.png';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [notification, setNotification] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectPath =
    new URLSearchParams(location.search).get('redirect') || '/';

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification('');
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setError('Please enter your email and password.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await login(email, password);
      navigate(redirectPath);
    } catch (error) {
      setError(error.message || 'Incorrect email or password.');
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    setNotification('Password reset feature is coming soon.');
  };

  return (
    <div className="auth-page-wrapper">

      {notification && (
        <div className="auth-notification">
          <Info size={18} />

          <span>{notification}</span>

          <button
            type="button"
            onClick={() => setNotification('')}
          >
            <X size={16} />
          </button>
        </div>
      )}

      <div className="auth-bg-glow auth-glow-one"></div>
      <div className="auth-bg-glow auth-glow-two"></div>
      <div className="auth-bg-glow auth-glow-three"></div>

      <div className="auth-card">

        <div className="auth-form-section">

          <div className="auth-header">

            <div className="auth-apple-icon">
              <img
                src={appleLogo}
                alt="Apple"
              />
            </div>

            <h1 className="auth-title">
              Sign in to AppleVerse
            </h1>

            <p className="auth-subtitle">
              Login to manage your account and orders.
            </p>

          </div>

          {error && (
            <div className="auth-error-banner">
              <span className="error-symbol">!</span>
              <span>{error}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="auth-form"
          >

            <div className="auth-field-group">
              <label htmlFor="email">
                Email
              </label>

              <div className="input-with-icon">

                <Mail
                  size={18}
                  className="input-icon"
                />

                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError('');
                  }}
                  required
                  autoComplete="email"
                />

              </div>
            </div>

            <div className="auth-field-group">
              <label htmlFor="password">
                Password
              </label>

              <div className="input-with-icon">

                <Lock
                  size={18}
                  className="input-icon"
                />

                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  required
                  autoComplete="current-password"
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>

              </div>
            </div>

            <div className="auth-options">

              <label className="remember-me">
                <input
                  type="checkbox"
                  id="remember"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={handleForgotPassword}
              >
                Forgot password?
              </button>

            </div>

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >

              {loading ? (
                <>
                  <span className="auth-spinner"></span>
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <img
                    src={appleLogo}
                    alt=""
                    className="login-button-apple-logo"
                  />

                  <span>Sign In</span>

                  <ArrowRight size={18} />
                </>
              )}

            </button>

          </form>

          <div className="auth-footer">

            <p>
              Don't have an account?{' '}
              <Link to="/signup">
                Create one
              </Link>
            </p>

            <div className="auth-security-notice">
              <ShieldCheck size={15} />

              <span>
                Your account information is secure.
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};