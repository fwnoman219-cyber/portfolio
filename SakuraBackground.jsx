import React from 'react';
import './SakuraBackground.css';

const SakuraBackground = () => {
  // Generate random particles
  const particles = Array.from({ length: 30 }).map((_, i) => {
    const size = Math.random() * 8 + 4; // 4px to 12px
    const left = Math.random() * 100;
    const animDuration = Math.random() * 10 + 10; // 10s to 20s
    const animDelay = Math.random() * 15;
    const opacity = Math.random() * 0.5 + 0.1;

    return (
      <div
        key={i}
        className="sakura-petal"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          left: `${left}%`,
          animationDuration: `${animDuration}s`,
          animationDelay: `${animDelay}s`,
          opacity: opacity,
        }}
      />
    );
  });

  return (
    <div className="sakura-container">
      {particles}
    </div>
  );
};

export default SakuraBackground;
