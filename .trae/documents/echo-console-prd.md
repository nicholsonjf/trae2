# Echo Console - Product Requirements Document

## 1. Product Overview

Echo Console is a production-ready single-page Progressive Web App (PWA) that serves as a modern front end for Vapi voice assistants. Built with React + TypeScript and Vite, it provides an installable, accessible, and responsive interface for voice interactions.

The app solves the need for a clean, professional interface to interact with Vapi voice assistants while offering offline capabilities and cross-platform compatibility through PWA technology.

## 2. Core Features

### 2.1 Feature Module

Our Echo Console requirements consist of the following main pages:
1. **Main Application**: Single-page interface containing header navigation, voice assistant panel, conversation transcript, control buttons, settings modal, and notification system.

### 2.2 Page Details

| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Main Application | Header | Display app title "Echo Console", theme toggle (light/dark), PWA install button (when available), settings access button |
| Main Application | Assistant Panel | Host Vapi voice assistant embed with clearly marked placeholder, responsive card container with safe content box and aspect-ratio container |
| Main Application | Transcript | Scrollable message history with user/assistant message bubbles, timestamps, retry and copy actions for each message |
| Main Application | Controls | Start/Stop voice session, Mute/Unmute microphone, Clear transcript history with state-based enable/disable logic |
| Main Application | Settings Modal | User display name input, audio device selector, persistent user notes text area, preferences management |
| Main Application | Toaster | Non-blocking notifications for errors, permission requests, PWA updates, and system messages |

## 3. Core Process

### User Interaction Flow
1. User opens Echo Console PWA
2. User can install app via install button in header
3. User configures settings (display name, audio device, notes)
4. User starts voice session via Controls
5. App requests microphone permission if needed
6. User interacts with Vapi voice assistant through embedded widget
7. Conversation appears in real-time transcript
8. User can mute/unmute, copy messages, or clear transcript
9. User can toggle between light/dark themes
10. App works offline with cached shell and shows connectivity status

```mermaid
graph TD
    A[App Launch] --> B[Header Navigation]
    B --> C[Settings Modal]
    B --> D[Theme Toggle]
    B --> E[PWA Install]
    A --> F[Assistant Panel]
    F --> G[Vapi Embed Placeholder]
    A --> H[Controls]
    H --> I[Start/Stop Session]
    H --> J[Mute/Unmute]
    H --> K[Clear Transcript]
    A --> L[Transcript Display]
    L --> M[Message Bubbles]
    L --> N[Copy/Retry Actions]
    A --> O[Toaster Notifications]
```

## 4. User Interface Design

### 4.1 Design Style

- **Primary Colors**: Theme color `#0ea5e9` (sky blue), Background `#0b1220` (near-black)
- **Button Style**: Rounded corners with soft shadows, comfortable padding
- **Typography**: System fonts with clear hierarchy, accessible font sizes
- **Layout Style**: Card-based UI with soft shadows, mobile-first responsive design
- **Theme Support**: Light/dark themes with system preference detection and localStorage persistence
- **Icons**: Maskable PWA icons (192px, 256px, 512px), consistent icon style throughout

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Main Application | Header | Fixed top navigation bar with app title, icon buttons for theme toggle, install prompt, and settings access |
| Main Application | Assistant Panel | Centered card container with rounded corners, shadow, and responsive aspect ratio for Vapi embed |
| Main Application | Transcript | Scrollable container with message bubbles (different styles for user/assistant), timestamps, and action buttons |
| Main Application | Controls | Horizontal button group with primary/secondary styling, disabled states, and clear visual feedback |
| Main Application | Settings Modal | Overlay modal with form inputs, device selectors, and text areas with proper focus management |
| Main Application | Toaster | Fixed position notification stack with auto-dismiss, different severity levels, and smooth animations |

### 4.3 Responsiveness

The application is mobile-first with desktop adaptation. Touch interaction optimization is implemented throughout. The transcript uses virtualized rendering for performance with large message histories. All components adapt to different screen sizes with appropriate breakpoints and flexible layouts.

## 5. Accessibility Requirements

- **Keyboard Navigation**: Full keyboard support with shortcuts (Space for start/stop, 'm' for mute, '?' for help)
- **ARIA Labels**: Comprehensive ARIA labels, roles, and descriptions for all interactive elements
- **Color Contrast**: AA compliance for all text and interactive elements
- **Focus Management**: Clear focus indicators and logical tab order
- **Reduced Motion**: Respect user's motion preferences
- **Screen Reader**: Full compatibility with assistive technologies

## 6. PWA Specifications

- **Manifest**: Complete web app manifest with proper start_url, display mode 'standalone', scope '/'
- **Service Worker**: App shell caching, offline fallback, runtime caching for HTTPS requests
- **Install Prompt**: Custom install button with beforeinstallprompt handling
- **Offline Support**: Cached shell shows "You're offline — the assistant requires connectivity" message
- **Update Notifications**: Toast notifications for service worker updates with reload option

## 7. Integration Requirements

### 7.1 Vapi Integration
- **Embed Placeholder**: Clearly marked `/* VAPI_EMBED_CODE_HERE */` comment in AssistantPanel component
- **Safe Container**: Responsive container with proper aspect ratio and content safety
- **Global Hook**: useEffect stub that activates when `window.Vapi` is detected
- **No Bundled Keys**: No external API keys or credentials in the codebase

### 7.2 Data Persistence
- **Local Storage**: Theme preferences, user settings, and notes
- **No Analytics**: Privacy-first approach with optional custom event hook interface
- **Minimal Data**: Only essential UI preferences stored locally

## 8. Technical Constraints

- **Framework**: React + TypeScript with Vite build system
- **State Management**: React Context for minimal state, no heavy state libraries
- **Performance**: Lighthouse PWA score, Performance ≥ 90 on desktop
- **Code Quality**: TypeScript strict mode, ESLint, Prettier configuration
- **Package Manager**: pnpm for dependency management
- **Browser Support**: Modern browsers with PWA capabilities