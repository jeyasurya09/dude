import React, { useEffect, useState } from 'react';

const Heart = ({ style }) => (
  <div style={style} className="absolute text-pink-300 opacity-50 select-none pointer-events-none animate-float">
    ❤️
  </div>
);

const AnimatedBackground = ({ light = false }) => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    const newHearts = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      fontSize: `${Math.random() * 20 + 10}px`,
      animationDelay: `${Math.random() * 5}s`,
      animationDuration: `${Math.random() * 4 + 4}s`,
    }));
    setHearts(newHearts);
  }, []);

  return (
    <div className={`fixed inset-0 overflow-hidden -z-10 ${light ? 'bg-white/80' : 'bg-romantic-gradient'}`}>
      {hearts.map((heart) => (
        <Heart
          key={heart.id}
          style={{
            left: heart.left,
            top: heart.top,
            fontSize: heart.fontSize,
            animationDelay: heart.animationDelay,
            animationDuration: heart.animationDuration,
            opacity: light ? 0.3 : 0.5
          }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;
