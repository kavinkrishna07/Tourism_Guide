import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const QrDetails = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  const title = state?.title || 'QR Heritage Note';
  const content =
    state?.content ||
    'No translated content was passed. Please go back and click a QR code.';
  const qrImage = state?.qrImage || '';

  return (
    <div className="qr-details-page">
      <div className="qr-details-card">
        <button className="back-link" onClick={() => navigate('/')}>
          ← Back to Home
        </button>
        {qrImage ? <img src={qrImage} alt={title} className="qr-details-image" /> : null}
        <h2 className="title">{title}</h2>
        <p className="qr-details-text">{content}</p>
      </div>
    </div>
  );
};

export default QrDetails;

