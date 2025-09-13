import React from 'react';
import VapiWidget from './components/VapiWidget';
import AppHeader from './components/AppHeader';
import { ThemeProvider } from './contexts/ThemeContext';
import './styles/globals.css';

function AppContent() {
  const apiKey = import.meta.env.VITE_VAPI_API_KEY;
  const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID;

  if (!apiKey || !assistantId) {
    return (
      <div className="flex flex-col w-full min-h-screen items-center justify-center bg-gray-50 dark:bg-gray-950">
        <AppHeader />
        <div className="flex flex-1 items-center justify-center w-full pt-20">
          <div className="text-center p-8 bg-white dark:bg-gray-900 rounded-lg shadow-lg max-w-md">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Configuration Required
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Please add your Vapi credentials to the .env file:
            </p>
            <div className="text-left bg-gray-100 dark:bg-gray-800 p-3 rounded text-sm font-mono">
              <div>VITE_VAPI_API_KEY=your-api-key</div>
              <div>VITE_VAPI_ASSISTANT_ID=your-assistant-id</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-950 dark:to-blue-950">
      <AppHeader />
      <div className="flex flex-1 items-center justify-center w-full pt-20">
        <VapiWidget apiKey={apiKey} assistantId={assistantId} />
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <div className="flex flex-col w-full min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900">
        <AppContent />
      </div>
    </ThemeProvider>
  );
}
