import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AnimatedBackground from '../components/AnimatedBackground';
import PasscodeInput from '../components/PasscodeInput';

const LandingPage = () => {
  const [error, setError] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const navigate = useNavigate();

  const handleUnlock = (code) => {
    if (code === '1809') {
      setError(false);
      navigate('/story');
    } else {
      setError(true);
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 500);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 relative animate-fade-in relative z-0">
      <AnimatedBackground />
      
      <div className="flex flex-col items-center bg-white/40 p-8 rounded-[3rem] shadow-2xl backdrop-blur-md max-w-sm w-full mx-auto border border-white/50">
        <div className="w-32 h-32 rounded-full overflow-hidden mb-6 shadow-xl border-4 border-white bg-pink-100 flex items-center justify-center">
          <span className="text-4xl text-center">📸<br/><span className="text-sm text-pink-400">Our Photo</span></span>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-800 mb-2 tracking-tight">Hey ❤️</h1>
        <p className="text-lg text-gray-600 mb-8 font-medium">I made something for you...</p>
        
        <PasscodeInput onSubmit={handleUnlock} error={error} isShaking={isShaking} />
      </div>
    </div>
  );
};

export default LandingPage;
