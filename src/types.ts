// Core Types
export type MessageRole = "user" | "assistant" | "system";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  at: number;
}

export interface UiState {
  running: boolean;
  muted: boolean;
  connected: boolean;
}

export interface UserSettings {
  theme: 'light' | 'dark' | 'system';
  displayName?: string;
  audioDeviceId?: string;
  userNotes?: string;
}

export interface PWAState {
  canInstall: boolean;
  isInstalled: boolean;
  updateAvailable: boolean;
}

// Vapi Integration Types
export interface VapiConfig {
  apiKey?: string;
  assistantId?: string;
  serverUrl?: string;
}

declare global {
  interface Window {
    Vapi?: {
      start: () => void;
      stop: () => void;
      mute: () => void;
      unmute: () => void;
      on: (event: string, callback: Function) => void;
    };
    onEvent?: (eventName: string, data: any) => void;
  }
}

// Component Props
export interface HeaderProps {
  onSettingsOpen: () => void;
}

export interface AssistantPanelProps {
  isRunning: boolean;
}

export interface TranscriptProps {
  messages: ChatMessage[];
  onRetry: (messageId: string) => void;
  onCopy: (messageId: string) => void;
}

export interface ControlsProps {
  running: boolean;
  muted: boolean;
  onStart: () => void;
  onStop: () => void;
  onMute: () => void;
  onUnmute: () => void;
  onClear: () => void;
}

export interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onSettingsChange: (settings: UserSettings) => void;
}

export interface ToasterProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Context Types
export interface ThemeContextType {
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  resolvedTheme: 'light' | 'dark';
}

export interface UiStateContextType {
  running: boolean;
  muted: boolean;
  connected: boolean;
  setRunning: (running: boolean) => void;
  setMuted: (muted: boolean) => void;
  setConnected: (connected: boolean) => void;
}

export interface TranscriptContextType {
  messages: ChatMessage[];
  append: (message: ChatMessage) => void;
  clear: () => void;
  copyAll: () => void;
}

// Hook Return Types
export interface UsePWAInstallReturn {
  canInstall: boolean;
  install: () => Promise<void>;
}

export interface UseTranscriptReturn {
  messages: ChatMessage[];
  append: (message: ChatMessage) => void;
  clear: () => void;
  copyAll: () => void;
}

export interface UseLocalStorageReturn<T> {
  value: T;
  setValue: (value: T | ((prev: T) => T)) => void;
}

export interface UseMediaPermissionsReturn {
  hasPermission: boolean;
  requestPermission: () => Promise<boolean>;
}