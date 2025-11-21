
import React from 'react';

const FloatingParticles: React.FC = () => {
  const particles = Array.from({ length: 20 });

  return (
    <>
      {particles.map((_, i) => (
        <div
          key={i}
          className="fixed w-0.5 h-0.5 bg-yellow-400/30 rounded-full pointer-events-none z-0 animate-float"
          style={{
            left: `${Math.random() * 100}vw`,
            top: `${Math.random() * 100}vh`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 4}s`,
          }}
        />
      ))}
    </>
  );
};

export default FloatingParticles;
