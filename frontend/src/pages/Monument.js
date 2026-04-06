import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loading from './Loading';

const Monument = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [monument, setMonument] = useState(null);
  const [language, setLanguage] = useState('en');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMonument = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await fetch(`http://localhost:5000/api/monument/${id}`);
        if (!response.ok) {
          throw new Error('Monument not found');
        }
        const data = await response.json();
        setTimeout(() => {
          setMonument(data);
          setCurrentIndex(0);
          setLoading(false);
        }, 1200); // 1–2 sec cinematic loading
      } catch (err) {
        setError(err.message || 'Failed to load monument');
        setLoading(false);
      }
    };

    fetchMonument();
  }, [id]);

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ta' : 'en'));
  };

  const handlePlayAudio = () => {
    if (!monument || !monument.timeline || !monument.timeline[currentIndex]) return;

    const event = monument.timeline[currentIndex];
    const text = language === 'en' ? event.englishText : event.tamilText;

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'en' ? 'en-IN' : 'ta-IN';
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Speech synthesis is not supported in this browser.');
    }
  };

  const handleNext = () => {
    if (!monument || !monument.timeline) return;
    setCurrentIndex((prev) =>
      prev < monument.timeline.length - 1 ? prev + 1 : prev
    );
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <div className="app-container">
        <div className="card">
          <p className="error-text">{error}</p>
          <button className="back-link" onClick={() => navigate('/')}>
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  const currentEvent =
    monument && monument.timeline ? monument.timeline[currentIndex] : null;

  if (!currentEvent) {
    return (
      <div className="app-container">
        <div className="card">
          <p className="error-text">No timeline data available.</p>
          <button className="back-link" onClick={() => navigate('/')}>
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  const isEven = currentIndex % 2 === 0;

  return (
    <div className="app-container">
      <div className="card">
        <button className="back-link" onClick={() => navigate('/')}>
          ← Back to Home
        </button>

        <h1 className="title">{monument.name}</h1>

        <div className="timeline-shell">
          <div className="timeline-line" />

          <div
            key={currentIndex}
            className={`timeline-event ${isEven ? 'event-left' : 'event-right'}`}
          >
            {isEven ? (
              <>
                <img
                  src={currentEvent.image}
                  alt={currentEvent.year}
                  className="monument-image"
                />
                <div className="timeline-text-block">
                  <div className="timeline-year">{currentEvent.year}</div>
                  <div className="timeline-text">
                    {language === 'en'
                      ? currentEvent.englishText
                      : currentEvent.tamilText}
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="timeline-text-block">
                  <div className="timeline-year">{currentEvent.year}</div>
                  <div className="timeline-text">
                    {language === 'en'
                      ? currentEvent.englishText
                      : currentEvent.tamilText}
                  </div>
                </div>
                <img
                  src={currentEvent.image}
                  alt={currentEvent.year}
                  className="monument-image"
                />
              </>
            )}
          </div>
        </div>

        <div className="controls-row">
          <button className="btn btn-secondary" onClick={handleToggleLanguage}>
            {language === 'en' ? 'தமிழ்' : 'English'}
          </button>
          <button className="btn btn-primary" onClick={handlePlayAudio}>
            Play Audio
          </button>
        </div>

        <div className="nav-row">
          <button
            className="nav-button"
            onClick={handlePrev}
            disabled={currentIndex === 0}
          >
            ← Previous
          </button>
          <button
            className="nav-button nav-button-primary"
            onClick={handleNext}
            disabled={
              !monument.timeline || currentIndex === monument.timeline.length - 1
            }
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Monument;

