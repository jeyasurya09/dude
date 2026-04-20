import React, { useState } from 'react';

const PasscodeInput = ({ onSubmit, error, isShaking }) => {
  const [code, setCode] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(code);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col items-center w-full max-w-xs">
      <input
        type="password"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="Enter our secret code 💌"
        className={`w-full px-6 py-4 text-center rounded-full bg-white/80 border 
          ${error ? 'border-red-400' : 'border-pink-200'}
          shadow-[0_8px_30px_rgb(0,0,0,0.04)] backdrop-blur-sm
          focus:outline-none focus:ring-2 focus:ring-pink-300 transition-all
          ${isShaking ? 'animate-shake' : ''} text-lg`}
      />
      
      <div className={`h-6 ${error ? 'opacity-100' : 'opacity-0'} transition-opacity`}>
        {error && (
          <p className="mt-2 text-red-500 font-medium animate-fade-in text-sm">
            Wrong passcode 💔 Try again
          </p>
        )}
      </div>

      <button
        type="submit"
        className="mt-4 px-10 py-3 bg-gradient-to-r from-pink-400 to-rose-400 
          text-white rounded-full font-semibold text-lg shadow-lg shadow-pink-200
          hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
      >
        Unlock ❤️
      </button>
    </form>
  );
};

export default PasscodeInput;
