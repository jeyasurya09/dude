import React from 'react';
import AnimatedBackground from '../components/AnimatedBackground';

const StoryPage = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative animate-fade-in">
      <AnimatedBackground light={true} />
      
      <div className="flex flex-col items-center justify-center max-w-2xl w-full text-center z-10 bg-white/60 p-10 rounded-[3rem] shadow-2xl backdrop-blur-md border border-white/50">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-4 tracking-tight drop-shadow-sm">
          Our Story ❤️
        </h1>
        <p className="text-xl text-gray-600 mb-12 font-medium">
          I made this just for you... ✨
        </p>
        
        <a 
          href="https://youtu.be/OW-U0q-VGwY" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-500 
            text-white rounded-full font-bold text-xl shadow-xl shadow-pink-200
            hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300
            flex items-center gap-3 overflow-hidden"
        >
          <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-500 -skew-x-12 -translate-x-full"></div>
          Watch Our Story 🎥
        </a>
      </div>
    </div>
  );
};

export default StoryPage;
