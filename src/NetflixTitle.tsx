import React, { useEffect, useState } from 'react';
import './NetflixTitle.css';
import netflixSound from './netflix-sound.mp3';
import { useNavigate } from 'react-router-dom';

const NetflixTitle = () => {
  const [startAnimation, setStartAnimation] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Start animation immediately
    setStartAnimation(true);

    // Try to play sound
    const audio = new Audio(netflixSound);
    audio.play().catch(error => {
      console.log("Auto-play prevented by browser policy. Interaction required for sound.", error);
    });

    // Navigate after animation
    const timer = setTimeout(() => {
      navigate('/browse');
    }, 4500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="netflix-container">
      <h1
        className={`netflix-logo-text ${startAnimation ? 'animate' : ''}`}
      >
        SOURABH NIRVANI
      </h1>
    </div>
  );
};

export default NetflixTitle;
