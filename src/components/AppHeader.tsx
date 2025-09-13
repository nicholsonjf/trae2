import React from 'react';

const FindMyTrialLogo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Magnifying glass handle */}
      <rect 
        x="65" 
        y="65" 
        width="8" 
        height="25" 
        rx="4" 
        fill="#2563eb"
        transform="rotate(45 69 77.5)"
      />
      
      {/* Magnifying glass outer circle */}
      <circle 
        cx="45" 
        cy="45" 
        r="25" 
        fill="none"
        stroke="#2563eb"
        strokeWidth="6"
      />
      
      {/* Inner circle background */}
      <circle 
        cx="45" 
        cy="45" 
        r="19" 
        fill="#2563eb"
      />
      
      {/* Medical cross - vertical bar */}
      <rect 
        x="42" 
        y="35" 
        width="6" 
        height="20" 
        fill="white"
        rx="1"
      />
      
      {/* Medical cross - horizontal bar */}
      <rect 
        x="35" 
        y="42" 
        width="20" 
        height="6" 
        fill="white"
        rx="1"
      />
    </svg>
  );
};

const AppHeader: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 w-screen h-screen z-50 bg-gradient-to-br from-sky-200 via-blue-100 to-slate-100 shadow-2xl backdrop-blur-sm border-b border-white/10 flex items-center justify-center">
      <div className="w-full flex items-center justify-center px-8 py-6 mx-auto">
        <div className="flex items-center justify-center gap-6">
          <FindMyTrialLogo className="w-20 h-20 flex-shrink-0" />
          <div className="text-left">
            <h1 className="text-5xl font-black text-gray-800 tracking-tight leading-tight">
              Find My Trial
            </h1>
          </div>
        </div>
      </div>

      {/* Decorative bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-300/50 to-transparent"></div>
    </header>
  );
};

export default AppHeader;
