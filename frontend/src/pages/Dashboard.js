import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="app-container">
      <div className="card">
        <h1 className="title">Smart Heritage Guide</h1>
        <p className="subtitle">Scan QR or explore monuments</p>

        <button className="btn btn-primary btn-large">Scan QR</button>

        <div className="button-row">
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/monument/thanjavur')}
          >
            Thanjavur Temple
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate('/monument/mysore')}
          >
            Mysore Palace
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

