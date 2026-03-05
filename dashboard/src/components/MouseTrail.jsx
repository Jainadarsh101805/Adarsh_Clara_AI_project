import React, { useEffect } from 'react';

const MouseTrail = () => {
  useEffect(() => {
    const handleMouseMove = (e) => {
      const container = document.getElementById('neural-trail-container');
      if (!container) return;

      const particle = document.createElement('div');
      particle.className = 'neural-particle';
      particle.style.left = `${e.clientX}px`;
      particle.style.top = `${e.clientY}px`;
      particle.style.animation = 'fadeOut 0.8s forwards';

      container.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 800);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return <div id="neural-trail-container" />;
};

export default MouseTrail;
