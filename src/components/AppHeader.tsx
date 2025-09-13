import React from 'react';

const AppHeader: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-screen h-screen z-50 bg-gradient-to-br from-blue-700 via-purple-700 via-indigo-700 to-slate-800 shadow-2xl backdrop-blur-sm border-b border-white/10 flex items-center justify-center">
      <div className="w-full flex items-center justify-center px-8 py-6 mx-auto">
        <div className="text-center">
          <h1 className="text-5xl font-black text-black tracking-tight drop-shadow-lg">
            Find My Trial
          </h1>
          <p className="text-black text-lg font-semibold tracking-wide mt-1 drop-shadow-md">
            Voice-Powered Clinical Trial Discovery
          </p>
        </div>
      </div>

      {/* Decorative bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white/30 to-transparent"></div>
    </header>
  );
};

export default AppHeader;
