import React from 'react';
import { Moon, Sun, Monitor, Download, Settings } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { HeaderProps } from '../types';

export function Header({ onSettingsOpen }: HeaderProps) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const { canInstall, install } = usePWAInstall();

  const handleInstall = async () => {
    try {
      await install();
    } catch (error) {
      console.error('Failed to install PWA:', error);
    }
  };

  const cycleTheme = () => {
    const themes: Array<'light' | 'dark' | 'system'> = ['light', 'dark', 'system'];
    const currentIndex = themes.indexOf(theme);
    const nextIndex = (currentIndex + 1) % themes.length;
    setTheme(themes[nextIndex]);
  };

  const getThemeIcon = () => {
    if (theme === 'system') {
      return <Monitor className="h-5 w-5" />;
    }
    return resolvedTheme === 'dark' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />;
  };

  const getThemeLabel = () => {
    if (theme === 'system') return 'System theme';
    return theme === 'dark' ? 'Dark theme' : 'Light theme';
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 40, width: '100%', borderBottom: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', backdropFilter: 'blur(4px)' }}>
      <div className="container flex items-center justify-between" style={{ height: '4rem', padding: '0 var(--spacing-md)' }}>
        {/* Logo and Title */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center justify-center" style={{ height: '2rem', width: '2rem', borderRadius: 'var(--radius-lg)', backgroundColor: 'var(--color-primary)', color: 'white' }}>
            <svg
              className="h-5 w-5"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z" />
            </svg>
          </div>
          <div>
            <h1 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)', color: 'var(--color-text)' }}>
              Echo Console
            </h1>
            <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-tertiary)' }}>
              Voice Assistant PWA
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* Theme Toggle */}
          <button
            onClick={cycleTheme}
            className="btn btn-ghost btn-icon"
            title={getThemeLabel()}
            aria-label={getThemeLabel()}
          >
            {getThemeIcon()}
          </button>

          {/* Install Button */}
          {canInstall && (
            <button
              onClick={handleInstall}
              className="btn btn-secondary"
              title="Install App"
              aria-label="Install Echo Console as PWA"
            >
              <Download className="h-4 w-4 mr-2" />
              <span className="hidden sm:inline">Install</span>
            </button>
          )}

          {/* Settings Button */}
          <button
            onClick={onSettingsOpen}
            className="btn btn-ghost btn-icon"
            title="Settings"
            aria-label="Open settings"
          >
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  );
}