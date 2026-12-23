import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Lock,
  Mail,
  User,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

import { useAuth } from '../context/AuthContext.jsx';
import './Auth.css';

import appleLogo from '../assets/images/dashboard/apple-logo.png';

export const Signup = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      await register(name, email, password);
      navigate('/');
    } catch (error) {
      setError(error.message || 'Could not create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">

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
              Create Your Account
            </h1>

            <p className="auth-subtitle">
              Create an account to continue.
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
              <label htmlFor="name">
                Full Name
              </label>

              <div className="input-with-icon">

                <User
                  size={18}
                  className="input-icon"
                />

                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  required
                  autoComplete="name"
                />

              </div>
            </div>

            <div className="auth-field-group">
              <label htmlFor="email">
                Email Address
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
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError('');
                  }}
                  required
                  autoComplete="new-password"
                />

              </div>
            </div>

            <div className="auth-field-group">
              <label htmlFor="confirmPassword">
                Confirm Password
              </label>

              <div className="input-with-icon">

                <Lock
                  size={18}
                  className="input-icon"
                />

                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setError('');
                  }}
                  required
                  autoComplete="new-password"
                />

              </div>
            </div>

            <button
              type="submit"
              className="auth-submit-btn"
              disabled={loading}
            >

              <span>
                {loading
                  ? 'Creating Account...'
                  : 'Create Account'}
              </span>

              <ArrowRight size={18} />

            </button>

          </form>

          <div className="auth-footer">

            <p>
              Already have an account?{' '}
              <Link to="/login">
                Sign in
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