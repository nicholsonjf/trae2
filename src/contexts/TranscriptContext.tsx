import React, { createContext, useContext, useState } from 'react';
import { TranscriptContextType, ChatMessage } from '../types';

const TranscriptContext = createContext<TranscriptContextType | undefined>(undefined);

export function TranscriptProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const append = (message: ChatMessage) => {
    setMessages(prev => [...prev, message]);
  };

  const clear = () => {
    setMessages([]);
  };

  const copyAll = async () => {
    const text = messages
      .map(msg => `${msg.role}: ${msg.text}`)
      .join('\n\n');
    
    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      console.error('Failed to copy transcript:', error);
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
  };

  const value: TranscriptContextType = {
    messages,
    append,
    clear,
    copyAll,
  };

  return (
    <TranscriptContext.Provider value={value}>
      {children}
    </TranscriptContext.Provider>
  );
}

export function useTranscript() {
  const context = useContext(TranscriptContext);
  if (context === undefined) {
    throw new Error('useTranscript must be used within a TranscriptProvider');
  }
  return context;
}