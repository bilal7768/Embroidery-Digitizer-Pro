
import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
        <div className="w-12 h-12 border-4 border-t-cyan-400 border-r-cyan-400 border-b-cyan-400 border-l-slate-600 rounded-full animate-spin"></div>
        <p className="mt-4 text-slate-300 text-lg font-semibold">Digitizing your design...</p>
        <p className="text-slate-400">This may take a moment.</p>
    </div>
  );
};
