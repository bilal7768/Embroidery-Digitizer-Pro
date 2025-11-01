import React from 'react';

const AlertIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
    </svg>
);

export const ApiKeyInstructions: React.FC = () => {
    return (
        <div className="w-full max-w-2xl bg-slate-800/50 border border-amber-500/30 rounded-lg p-8 text-center animate-fade-in">
            <div className="flex justify-center mb-4">
                <AlertIcon />
            </div>
            <h2 className="text-2xl font-bold text-amber-400 mb-2">API Key Not Configured</h2>
            <p className="text-slate-300 mb-6">
                This application requires a Gemini API key to function. It seems the key is missing from your environment configuration. Please follow the steps below to set it up.
            </p>
            <div className="text-left bg-slate-900/50 p-6 rounded-md border border-slate-700">
                <h3 className="font-semibold text-lg text-slate-100 mb-3">Setup Instructions (for Vercel, Netlify, etc.)</h3>
                <ol className="list-decimal list-inside space-y-2 text-slate-400">
                    <li>Go to your project's dashboard on your hosting provider (e.g., Vercel).</li>
                    <li>Navigate to the project settings, then find the "Environment Variables" section.</li>
                    <li>
                        Create a new environment variable with the name{' '}
                        <code className="bg-slate-700 text-cyan-400 font-mono p-1 rounded-md text-sm">API_KEY</code>.
                    </li>
                    <li>
                        Paste your Gemini API key into the value field. You can get a key from{' '}
                        <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                            Google AI Studio
                        </a>.
                    </li>
                    <li>Save the variable and redeploy your application for the changes to take effect.</li>
                </ol>
            </div>
        </div>
    );
};