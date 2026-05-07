import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Loading from './Loading';

const Monument = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [monument, setMonument] = useState(null);
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [visibleEvents, setVisibleEvents] = useState({});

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
          setLoading(false);
        }, 1200); // 1–2 sec cinematic loading
      } catch (err) {
        setError(err.message || 'Failed to load monument');
        setLoading(false);
      }
    };

    fetchMonument();
  }, [id]);

  useEffect(() => {
    if (!monument?.timeline?.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number(entry.target.dataset.index);
          setVisibleEvents((prev) => ({ ...prev, [idx]: true }));
        });
      },
      { threshold: 0.22 }
    );

    const nodes = document.querySelectorAll('.desktop-timeline-event');
    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, [monument]);

  const getEventText = (event) => {
    if (language === 'ta') return event.tamilText;
    if (language === 'fr') return event.frenchText || event.englishText;
    if (language === 'ru') return event.russianText || event.englishText;
    return event.englishText;
  };

  const handlePlayAudio = (event) => {
    if (!event) return;
    const text = getEventText(event);

    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang =
        language === 'ta'
          ? 'ta-IN'
          : language === 'fr'
            ? 'fr-FR'
            : language === 'ru'
              ? 'ru-RU'
              : 'en-IN';
      window.speechSynthesis.speak(utterance);
    } else {
      alert('Speech synthesis is not supported in this browser.');
    }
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

  const timeline = monument?.timeline || [];

  if (!timeline.length) {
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

  return (
    <div className="app-container desktop-monument-page">
      <div className="desktop-shell">
        <div className="heritage-bg-decor" aria-hidden="true">
          <div className="bg-bird bird-one" />
          <div className="bg-bird bird-two" />
          <div className="bg-bird bird-three" />
          <div className="bg-bow bow-one">
            <span className="bow-string" />
          </div>
          <div className="bg-arrow-projectile projectile-one">
            <span className="arrow-line" />
            <span className="arrow-head" />
          </div>
        </div>
        <div className="desktop-sticky-controls">
          <button className="back-link" onClick={() => navigate('/')}>
            ← Back to Home
          </button>
          <select
            className="language-select"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            <option value="en">English</option>
            <option value="ta">Tamil</option>
            <option value="fr">French</option>
            <option value="ru">Russian</option>
          </select>
        </div>

        <h1 className="title desktop-title">{monument.name}</h1>
        <div className="timeline-top-dot" />
        <div className="timeline-spine" />

        <div className="desktop-events">
          {timeline.map((event, index) => {
            const isEven = index % 2 === 0;
            const text = getEventText(event);
            const extraText =
              language === 'ta'
                ? `${monument.name} பாரம்பரிய வரலாற்றின் ${timeline.length} பகுதிகளில் இது ${index + 1}-வது முக்கிய நிகழ்வு.`
                : language === 'fr'
                  ? `Cet episode est la partie ${index + 1} sur ${timeline.length} de l'histoire patrimoniale de ${monument.name}.`
                  : language === 'ru'
                    ? `Этот эпизод — ${index + 1}-я из ${timeline.length} частей исторического наследия ${monument.name}.`
                    : `This moment is part ${index + 1} of ${timeline.length} in the heritage story of ${monument.name}.`;
            return (
              <section
                key={`${event.year}-${index}`}
                data-index={index}
                className={`desktop-timeline-event ${
                  isEven ? 'event-left' : 'event-right'
                } ${visibleEvents[index] ? 'is-visible' : ''}`}
              >
                <div
                  className={`zigzag-segment ${
                    isEven ? 'zigzag-right' : 'zigzag-left'
                  }`}
                />
                <div className="desktop-event-image-wrap">
                  <img src={event.image} alt={event.year} className="desktop-event-image" />
                </div>
                <div
                  className="desktop-event-card"
                  onMouseEnter={() => handlePlayAudio(event)}
                  onMouseLeave={() => window.speechSynthesis.cancel()}
                >
                  <p className="timeline-year">{event.year}</p>
                  <p className="desktop-event-text">{text}</p>
                  <p className="desktop-event-extra">{extraText}</p>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Monument;

