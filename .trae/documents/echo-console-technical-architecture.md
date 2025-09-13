# Echo Console - Technical Architecture Document

## 1. Architecture Design

```mermaid
graph TD
    A[User Browser] --> B[React Frontend Application]
    B --> C[Service Worker]
    B --> D[Local Storage]
    B --> E[Vapi SDK Integration]
    C --> F[Cache Storage]
    E --> G[Vapi Voice Assistant API]

    subgraph "Frontend Layer"
        B
        C
    end

    subgraph "Browser Storage"
        D
        F
    end

    subgraph "External Services"
        G
    end
```

## 2. Technology Description

- Frontend: React@18 + TypeScript@5 + Vite@5 + TailwindCSS@3
- PWA: vite-plugin-pwa + Workbox
- State Management: React Context API
- Storage: Browser LocalStorage + Cache API
- Build Tools: ESLint + Prettier
- Package Manager: pnpm

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| / | Main application interface with all components (SPA) |
| /offline | Service worker fallback page for offline state |

## 4. Component Architecture

### 4.1 Core Components

```typescript
// Main App Structure
App.tsx
├── Header.tsx (navigation, theme toggle, install button)
├── AssistantPanel.tsx (Vapi embed container)
├── Transcript.tsx (message history display)
├── Controls.tsx (voice session controls)
├── SettingsModal.tsx (user preferences)
└── Toaster.tsx (notifications)
```

### 4.2 Context Providers

```typescript
// Theme Context
interface ThemeContextType {
  theme: 'light' | 'dark' | 'system';
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

// UI State Context
interface UiStateContextType {
  running: boolean;
  muted: boolean;
  setRunning: (running: boolean) => void;
  setMuted: (muted: boolean) => void;
}

// Transcript Context
interface TranscriptContextType {
  messages: ChatMessage[];
  append: (message: ChatMessage) => void;
  clear: () => void;
  copyAll: () => void;
}
```

### 4.3 Custom Hooks

```typescript
// PWA Install Hook
function usePWAInstall(): {
  canInstall: boolean;
  install: () => Promise<void>;
}

// Transcript Management Hook
function useTranscript(): {
  messages: ChatMessage[];
  append: (message: ChatMessage) => void;
  clear: () => void;
  copyAll: () => void;
}

// Local Storage Hook
function useLocalStorage<T>(key: string, defaultValue: T): [T, (value: T) => void]

// Media Permissions Hook
function useMediaPermissions(): {
  hasPermission: boolean;
  requestPermission: () => Promise<boolean>;
}
```

## 5. Service Worker Architecture

```mermaid
graph TD
    A[Service Worker] --> B[App Shell Cache]
    A --> C[Runtime Cache]
    A --> D[Offline Fallback]
    
    B --> E[HTML/CSS/JS Assets]
    C --> F[HTTPS API Requests]
    D --> G[Offline Page]
    
    subgraph "Caching Strategy"
        H[Cache First: Static Assets]
        I[Stale While Revalidate: API Calls]
        J[Network First: Dynamic Content]
    end
```

## 6. Data Model

### 6.1 Data Model Definition

```mermaid
erDiagram
    USER_SETTINGS {
        string theme
        string displayName
        string audioDeviceId
        string userNotes
        number timestamp
    }
    
    CHAT_MESSAGE {
        string id
        string role
        string text
        number timestamp
    }
    
    UI_STATE {
        boolean running
        boolean muted
        boolean connected
    }
    
    PWA_STATE {
        boolean canInstall
        boolean isInstalled
        boolean updateAvailable
    }
```

### 6.2 TypeScript Type Definitions

```typescript
// Core Types
type MessageRole = "user" | "assistant" | "system";

interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  at: number;
}

interface UiState {
  running: boolean;
  muted: boolean;
  connected: boolean;
}

interface UserSettings {
  theme: 'light' | 'dark' | 'system';
  displayName?: string;
  audioDeviceId?: string;
  userNotes?: string;
}

interface PWAState {
  canInstall: boolean;
  isInstalled: boolean;
  updateAvailable: boolean;
}

// Vapi Integration Types
interface VapiConfig {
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
interface HeaderProps {
  onSettingsOpen: () => void;
}

interface AssistantPanelProps {
  isRunning: boolean;
}

interface TranscriptProps {
  messages: ChatMessage[];
  onRetry: (messageId: string) => void;
  onCopy: (messageId: string) => void;
}

interface ControlsProps {
  running: boolean;
  muted: boolean;
  onStart: () => void;
  onStop: () => void;
  onMute: () => void;
  onUnmute: () => void;
  onClear: () => void;
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: UserSettings;
  onSettingsChange: (settings: UserSettings) => void;
}

interface ToasterProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
}

interface Notification {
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
```

## 7. PWA Configuration

### 7.1 Manifest Configuration

```json
{
  "name": "Echo Console",
  "short_name": "Echo",
  "description": "Single-page PWA front end for a Vapi voice assistant.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0b1220",
  "theme_color": "#0ea5e9",
  "scope": "/",
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icons/icon-256.png",
      "sizes": "256x256",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable any"
    }
  ]
}
```

### 7.2 Vite PWA Plugin Configuration

```typescript
// vite.config.ts
import { VitePWA } from 'vite-plugin-pwa';

export default {
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/.*/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'https-calls',
              expiration: {
                maxEntries: 32,
                maxAgeSeconds: 24 * 60 * 60 // 24 hours
              }
            }
          }
        ]
      },
      manifest: {
        // manifest configuration as above
      }
    })
  ]
};
```

## 8. File Structure

```
echo-console/
├── public/
│   ├── manifest.webmanifest
│   ├── icons/
│   │   ├── icon-192.png
│   │   ├── icon-256.png
│   │   └── icon-512.png
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── AssistantPanel.tsx
│   │   ├── Transcript.tsx
│   │   ├── Controls.tsx
│   │   ├── SettingsModal.tsx
│   │   └── Toaster.tsx
│   ├── contexts/
│   │   ├── ThemeContext.tsx
│   │   ├── UiStateContext.tsx
│   │   └── TranscriptContext.tsx
│   ├── hooks/
│   │   ├── usePWAInstall.ts
│   │   ├── useTranscript.ts
│   │   ├── useLocalStorage.ts
│   │   └── useMediaPermissions.ts
│   ├── lib/
│   │   ├── pwa.ts
│   │   └── storage.ts
│   ├── styles/
│   │   ├── tokens.css
│   │   └── globals.css
│   ├── types.ts
│   ├── App.tsx
│   ├── main.tsx
│   └── sw.ts
├── package.json
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
├── eslint.config.js
└── README.md
```

## 9. Performance Considerations

- **Code Splitting**: Dynamic imports for modal components
- **Virtualization**: Transcript uses virtual scrolling for large message lists
- **Caching**: Aggressive caching of static assets via service worker
- **Bundle Size**: Tree shaking and minimal dependencies
- **Lazy Loading**: Components loaded on demand
- **Memory Management**: Proper cleanup of event listeners and timers