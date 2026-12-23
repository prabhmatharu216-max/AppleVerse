import React from 'react';
import './Loader.css';

export const Loader = ({ message = 'Loading AppleVerse...' }) => {
  return (
    <div className="apple-loader-container">
      <div className="apple-spinner-ring">
        <div className="ring-blade"></div>
        <div className="ring-blade"></div>
        <div className="ring-blade"></div>
        <div className="ring-blade"></div>
        <div className="ring-blade"></div>
        <div className="ring-blade"></div>
        <div className="ring-blade"></div>
        <div className="ring-blade"></div>
      </div>

      {message && (
        <p className="apple-loader-text">
          {message}
        </p>
      )}
    </div>
  );
};