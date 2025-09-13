# Echo Console

A production-ready **single-page Progressive Web App (PWA)** front end for **Vapi voice assistants**. Built with React + TypeScript and Vite, Echo Console provides an installable, accessible, and responsive interface for voice interactions.

## ✨ Features

- 🎙️ **Voice Assistant Integration** - Ready-to-use Vapi embed placeholder
- 📱 **Progressive Web App** - Installable with offline support
- 🌓 **Theme System** - Light, dark, and system themes
- ♿ **Accessibility First** - WCAG AA compliant with keyboard navigation
- 📝 **Conversation Transcript** - Real-time message history with copy/retry actions
- ⚙️ **Settings Management** - User preferences with local storage
- 🔔 **Smart Notifications** - Toast system for user feedback
- 📱 **Responsive Design** - Mobile-first with desktop adaptation
- ⌨️ **Keyboard Shortcuts** - Space (start/stop), M (mute), ? (help)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ (recommended)
- npm or pnpm

### Installation

```bash
# Clone or download the project
cd echo-console

# Install dependencies
npm install
# or
pnpm install

# Start development server
npm run dev
# or
pnpm dev
```

### Development

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Linting
npm run lint
```

## 🔧 Vapi Integration

### Adding Your Vapi Voice Assistant

1. **Find the placeholder**: Search for `VAPI_EMBED_CODE_HERE` in the codebase
2. **Location**: `src/components/AssistantPanel.tsx` around line 45
3. **Replace the comment** with your Vapi embed snippet:

```tsx
{/* ===== VAPI EMBED START ===== */}

{/* Replace this comment with your Vapi embed code */}
<script src="https://vapi.ai/js/embed.js"></script>
<div id="vapi-widget" data-assistant-id="your-assistant-id"></div>

{/* ===== VAPI EMBED END ===== */}
```

4. **Remove the placeholder content** (the instruction panel and demo content)
5. **Test your integration** by starting a voice session

### Vapi Event Handling

The app includes a `useEffect` hook in `AssistantPanel.tsx` that automatically detects when `window.Vapi` is available:

```tsx
useEffect(() => {
  if (window.Vapi) {
    console.log('Vapi SDK detected and ready for integration');
    
    // Example event listeners
    window.Vapi.on('call-start', () => {
      console.log('Call started');
    });
    
    window.Vapi.on('message', (message) => {
      // Add message to transcript
      append({
        id: Date.now().toString(),
        role: message.role,
        text: message.content,
        at: Date.now()
      });
    });
  }
}, []);
```

## 🎨 Customization

### Theme Tokens

Customize colors, spacing, and other design tokens in `src/styles/tokens.css`:

```css
:root {
  --color-primary: #0ea5e9;        /* Primary brand color */
  --color-background: #ffffff;      /* Light theme background */
  --spacing-md: 1rem;              /* Base spacing unit */
  --radius-lg: 0.5rem;             /* Border radius */
}

.dark {
  --color-background: #0b1220;      /* Dark theme background */
}
```

### PWA Configuration

Update PWA settings in `vite.config.ts`:

```typescript
VitePWA({
  manifest: {
    name: 'Your App Name',
    short_name: 'YourApp',
    description: 'Your app description',
    theme_color: '#your-color',
    // ... other manifest options
  }
})
```

### Icons

Replace the generated icons in `public/icons/` with your own:
- `icon-192.svg` - 192x192 app icon
- `icon-256.svg` - 256x256 app icon  
- `icon-512.svg` - 512x512 app icon
- `favicon.svg` - Browser favicon

For production, convert SVG icons to PNG format using tools like:
- [Squoosh](https://squoosh.app/)
- [SVGOMG](https://jakearchibald.github.io/svgomg/)
- ImageMagick: `convert icon.svg -resize 192x192 icon-192.png`

## 📱 PWA Features

### Installation

- **Desktop**: Click the install button in the header or use browser's install prompt
- **Mobile**: Use "Add to Home Screen" from browser menu
- **Programmatic**: The app handles `beforeinstallprompt` events automatically

### Offline Support

- **App Shell Caching**: Core UI works offline
- **Fallback Page**: Shows connectivity status when offline
- **Runtime Caching**: API calls cached with stale-while-revalidate strategy

### Service Worker Updates

- **Auto-update**: New versions install automatically
- **Update Notifications**: Toast prompts user to reload for updates
- **Manual Control**: Use `skipWaiting()` from `src/lib/pwa.ts`

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Start/Stop voice session |
| `M` | Mute/Unmute microphone |
| `?` | Show keyboard shortcuts help |
| `Esc` | Close open modals |

## 🧪 Testing

### PWA Testing

1. **Build the app**: `npm run build`
2. **Serve locally**: `npm run preview`
3. **Test offline**: 
   - Open DevTools → Network tab
   - Check "Offline" checkbox
   - Reload the page
4. **Test installation**:
   - Open in Chrome/Edge
   - Look for install prompt or button
   - Install and test standalone mode

### Lighthouse Audit

```bash
# Install Lighthouse CLI
npm install -g lighthouse

# Run audit on local build
lighthouse http://localhost:4173 --view
```

Target scores:
- **Performance**: ≥90
- **Accessibility**: ≥95
- **Best Practices**: ≥90
- **SEO**: ≥90
- **PWA**: ✅ Installable

## 🏗️ Architecture

### Project Structure

```
src/
├── components/          # React components
│   ├── Header.tsx      # Navigation and theme toggle
│   ├── AssistantPanel.tsx  # Vapi embed container
│   ├── Transcript.tsx  # Message history
│   ├── Controls.tsx    # Voice session controls
│   ├── SettingsModal.tsx   # User preferences
│   └── Toaster.tsx     # Notification system
├── contexts/           # React Context providers
│   ├── ThemeContext.tsx    # Theme management
│   ├── UiStateContext.tsx  # UI state
│   └── TranscriptContext.tsx   # Message history
├── hooks/              # Custom React hooks
│   ├── usePWAInstall.ts    # PWA installation
│   ├── useLocalStorage.ts  # Local storage
│   └── useMediaPermissions.ts  # Microphone access
├── lib/                # Utility libraries
│   ├── pwa.ts         # PWA utilities
│   └── storage.ts     # Storage helpers
├── styles/             # CSS and design tokens
│   ├── tokens.css     # Design system tokens
│   └── globals.css    # Global styles and components
└── types.ts           # TypeScript type definitions
```

### State Management

- **Theme**: React Context + localStorage
- **UI State**: React Context (running, muted, connected)
- **Transcript**: React Context + local state
- **Settings**: Custom hook + localStorage
- **Notifications**: Local state with custom hook

### Performance Optimizations

- **Code Splitting**: Dynamic imports for modals
- **Virtualization**: Transcript scrolling for large histories
- **Service Worker**: Aggressive caching of static assets
- **Bundle Analysis**: Tree shaking and minimal dependencies

## 🔒 Privacy & Security

- **No Analytics**: Privacy-first approach by default
- **Local Storage Only**: No external data collection
- **Secure Contexts**: HTTPS required for PWA features
- **Permissions**: Explicit microphone permission requests
- **Content Security**: No inline scripts or unsafe evaluations

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Netlify

```bash
# Build command
npm run build

# Publish directory
dist
```

### Static Hosting

```bash
# Build for production
npm run build

# Upload 'dist' folder to your hosting provider
```

### Environment Variables

No environment variables required for basic functionality. Add your own as needed for analytics or additional integrations.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

- **Issues**: Report bugs and request features via GitHub Issues
- **Documentation**: Check this README and inline code comments
- **Vapi Integration**: Refer to [Vapi documentation](https://docs.vapi.ai/)

---

**Built with ❤️ using React, TypeScript, and Vite**