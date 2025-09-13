import React from 'react';
import VapiWidget from './components/VapiWidget';
import { ThemeProvider } from './contexts/ThemeContext';
import './styles/globals.css';

function AppContent() {
  const apiKey = import.meta.env.VITE_VAPI_API_KEY;
  const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID;

  if (!apiKey || !assistantId) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Configuration Required
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Please add your Vapi credentials to the .env file
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
      <VapiWidget apiKey={apiKey} assistantId={assistantId} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}