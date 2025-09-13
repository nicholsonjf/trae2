import React from 'react';

const AppHeader: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-screen h-screen z-50 bg-gradient-to-br from-blue-700 via-purple-700 via-indigo-700 to-slate-800 shadow-2xl backdrop-blur-sm border-b border-white/10 flex items-center justify-center">
      <div className="flex flex-col items-center justify-center px-8 py-6 space-y-6 text-center">
        {/* Enhanced Custom SVG Logo */}
        <div className="w-20 h-20 bg-gradient-to-br from-white to-blue-50 rounded-3xl flex items-center justify-center shadow-xl ring-2 ring-white/20">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-blue-600"
          >
            <path
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div>
          <h1 className="text-6xl font-black text-white tracking-tight bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent drop-shadow-lg">
            Find My Trial
          </h1>
          <p className="text-blue-200/90 text-xl font-semibold tracking-wide mt-3 drop-shadow-md">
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
