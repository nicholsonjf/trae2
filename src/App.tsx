import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { AssistantPanel } from './components/AssistantPanel';
import { Transcript } from './components/Transcript';
import { Controls } from './components/Controls';
import { SettingsModal } from './components/SettingsModal';
import { Toaster, useNotifications } from './components/Toaster';
import { ThemeProvider } from './contexts/ThemeContext';
import { UiStateProvider, useUiState } from './contexts/UiStateContext';
import { TranscriptProvider, useTranscript } from './contexts/TranscriptContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useMediaPermissions } from './hooks/useMediaPermissions';
import { UserSettings, ChatMessage } from './types';
import './styles/globals.css';

function AppContent() {
  const { running, muted, connected, setRunning, setMuted } = useUiState();
  const { messages, append, clear } = useTranscript();
  const { hasPermission, requestPermission } = useMediaPermissions();
  const notifications = useNotifications();
  
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [userSettings, setUserSettings] = useLocalStorage<UserSettings>('echo-console-settings', {
    theme: 'system',
    displayName: '',
    audioDeviceId: '',
    userNotes: '',
  });

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      switch (e.key.toLowerCase()) {
        case ' ': // Space - Start/Stop
          e.preventDefault();
          handleStartStop();
          break;
        case 'm': // M - Mute/Unmute
          e.preventDefault();
          handleMuteToggle();
          break;
        case '?': // ? - Show shortcuts help
          e.preventDefault();
          showShortcutsHelp();
          break;
        case 'escape': // Escape - Close modals
          if (isSettingsOpen) {
            setIsSettingsOpen(false);
          }
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [running, muted, connected, isSettingsOpen]);

  // Service Worker update detection
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        notifications.info(
          'App Updated',
          'A new version is available. Reload to get the latest features.',
          {
            duration: 0,
            action: {
              label: 'Reload',
              onClick: () => window.location.reload(),
            },
          }
        );
      });
    }
  }, []);

  const handleStartStop = async () => {
    if (!connected) {
      notifications.error('No Connection', 'Please check your internet connection.');
      return;
    }

    if (running) {
      // Stop session
      setRunning(false);
      setMuted(false);
      
      // Call Vapi stop if available
      if (window.Vapi) {
        window.Vapi.stop();
      }
      
      notifications.success('Session Ended', 'Voice session has been stopped.');
    } else {
      // Request microphone permission if needed
      if (!hasPermission) {
        const granted = await requestPermission();
        if (!granted) {
          notifications.error(
            'Microphone Access Required',
            'Please allow microphone access to use voice features.',
            {
              action: {
                label: 'Try Again',
                onClick: () => requestPermission(),
              },
            }
          );
          return;
        }
      }

      // Start session
      setRunning(true);
      
      // Call Vapi start if available
      if (window.Vapi) {
        window.Vapi.start();
      }
      
      notifications.success('Session Started', 'Voice session is now active.');
      
      // Add a demo message for testing
      const demoMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'assistant',
        text: 'Hello! I\'m your voice assistant. How can I help you today?',
        at: Date.now(),
      };
      append(demoMessage);
    }
  };

  const handleMuteToggle = () => {
    if (!running) return;

    if (muted) {
      setMuted(false);
      if (window.Vapi) {
        window.Vapi.unmute();
      }
      notifications.info('Microphone Unmuted');
    } else {
      setMuted(true);
      if (window.Vapi) {
        window.Vapi.mute();
      }
      notifications.info('Microphone Muted');
    }
  };

  const handleClear = () => {
    clear();
    notifications.success('Transcript Cleared', 'Conversation history has been cleared.');
  };

  const handleRetry = (messageId: string) => {
    const message = messages.find(m => m.id === messageId);
    if (message) {
      notifications.info('Retrying Message', `Retrying: "${message.text.substring(0, 50)}..."`);
      // In a real implementation, this would retry the message with Vapi
    }
  };

  const handleCopy = (messageId: string) => {
    notifications.success('Copied', 'Message copied to clipboard.');
  };

  const showShortcutsHelp = () => {
    notifications.info(
      'Keyboard Shortcuts',
      'Space: Start/Stop • M: Mute/Unmute • ?: Show this help • Esc: Close modals',
      { duration: 8000 }
    );
  };

  // Show offline notification
  useEffect(() => {
    if (!connected) {
      notifications.warning(
        'You\'re Offline',
        'The voice assistant requires an internet connection to work.',
        { duration: 0 }
      );
    } else {
      // Clear offline notifications when back online
      notifications.clearAll();
      notifications.success('Back Online', 'Internet connection restored.');
    }
  }, [connected]);

  return (
    <div className="flex min-h-screen flex-col bg-gray-50 dark:bg-gray-950">
      <Header onSettingsOpen={() => setIsSettingsOpen(true)} />
      
      <main className="flex flex-1 flex-col">
        <AssistantPanel isRunning={running} />
        <Transcript 
          messages={messages}
          onRetry={handleRetry}
          onCopy={handleCopy}
        />
      </main>
      
      <Controls
        running={running}
        muted={muted}
        onStart={handleStartStop}
        onStop={handleStartStop}
        onMute={handleMuteToggle}
        onUnmute={handleMuteToggle}
        onClear={handleClear}
      />
      
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={userSettings}
        onSettingsChange={setUserSettings}
      />
      
      <Toaster
        notifications={notifications.notifications}
        onDismiss={notifications.dismissNotification}
      />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <UiStateProvider>
        <TranscriptProvider>
          <AppContent />
        </TranscriptProvider>
      </UiStateProvider>
    </ThemeProvider>
  );
}

export default App;