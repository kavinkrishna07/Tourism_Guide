import React from 'react';

const Loading = () => {
  return (
    <div className="app-container">
      <div className="card loading-card">
        <div className="heritage-loader" aria-hidden="true">
          <span className="loader-column" />
          <span className="loader-column" />
          <span className="loader-column" />
          <span className="loader-column" />
          <span className="loader-arch" />
        </div>
        <div className="loading-dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="loading-text">Loading history...</p>
      </div>
    </div>
  );
};

export default Loading;

