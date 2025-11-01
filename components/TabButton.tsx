
import React from 'react';

interface TabButtonProps {
    label: string;
    isActive: boolean;
    onClick: () => void;
}

export const TabButton: React.FC<TabButtonProps> = ({ label, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                isActive 
                ? 'bg-cyan-500 text-white shadow-md' 
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/70'
            }`}
        >
            {label}
        </button>
    )
}
