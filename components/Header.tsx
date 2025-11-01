
import React from 'react';

const NeedleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14.5 2.5l7 7-12 12-7-7 12-12z" />
        <path d="M12 15l-3.5 3.5" />
        <path d="M17 9l-3.5 3.5" />
        <path d="M2.5 21.5l7-7" />
    </svg>
);


export const Header: React.FC = () => {
  return (
    <header className="text-center mb-8 md:mb-12">
        <div className="flex justify-center items-center gap-4 mb-2">
            <NeedleIcon />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
                Embroidery Digitizer Pro
            </h1>
        </div>
      <p className="text-lg text-slate-400">
        AI-Powered Embroidery File Conversion & Optimization
      </p>
    </header>
  );
};
