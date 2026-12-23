import React, { useState } from 'react';
import './Support.css';

export const Support = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="support-page">
      <div className="support-container">

        <h1>AppleVerse Support</h1>
        <p>How can we help you?</p>

        <div className="support-box">

          {!submitted ? (
            <form onSubmit={handleSubmit}>

              <div className="support-form-group">
                <label>Name</label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  required
                />
              </div>

              <div className="support-form-group">
                <label>Email</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                />
              </div>

              <div className="support-form-group">
                <label>Describe your problem</label>

                <textarea
                  placeholder="Tell us how we can help you..."
                  rows="5"
                  required
                />
              </div>

              <button
                type="submit"
                className="support-submit-btn"
              >
                Send Message
              </button>

            </form>
          ) : (
            <div className="support-success">

              <h2>Message Sent Successfully!</h2>

              <p>
                Thank you for contacting AppleVerse Support.
                We'll get back to you soon.
              </p>

              <button
                type="button"
                className="support-submit-btn"
                onClick={() => setSubmitted(false)}
              >
                Send Another Message
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};