import React, { createContext, useContext, useState } from 'react';
import { UiStateContextType } from '../types';

const UiStateContext = createContext<UiStateContextType | undefined>(undefined);

export function UiStateProvider({ children }: { children: React.ReactNode }) {
  const [running, setRunning] = useState(false);
  const [muted, setMuted] = useState(false);
  const [connected, setConnected] = useState(navigator.onLine);

  // Listen for online/offline events
  React.useEffect(() => {
    const handleOnline = () => setConnected(true);
    const handleOffline = () => setConnected(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const value: UiStateContextType = {
    running,
    muted,
    connected,
    setRunning,
    setMuted,
    setConnected,
  };

  return (
    <UiStateContext.Provider value={value}>
      {children}
    </UiStateContext.Provider>
  );
}

export function useUiState() {
  const context = useContext(UiStateContext);
  if (context === undefined) {
    throw new Error('useUiState must be used within a UiStateProvider');
  }
  return context;
}