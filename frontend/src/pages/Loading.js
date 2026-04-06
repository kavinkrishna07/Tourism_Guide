import React from 'react';

const Loading = () => {
  return (
    <div className="app-container">
      <div className="card loading-card">
        <div className="spinner" />
        <p className="loading-text">Loading history...</p>
      </div>
    </div>
  );
};

export default Loading;

