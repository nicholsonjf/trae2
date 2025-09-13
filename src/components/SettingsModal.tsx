import React, { useState, useEffect } from 'react';
import { X, User, Mic, FileText, Palette } from 'lucide-react';
import { SettingsModalProps, UserSettings } from '../types';
import { useTheme } from '../contexts/ThemeContext';

export function SettingsModal({
  isOpen,
  onClose,
  settings,
  onSettingsChange,
}: SettingsModalProps) {
  const { theme, setTheme } = useTheme();
  const [localSettings, setLocalSettings] = useState<UserSettings>(settings);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);

  // Load audio devices
  useEffect(() => {
    const loadAudioDevices = async () => {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devices.filter(device => device.kind === 'audioinput');
        setAudioDevices(audioInputs);
      } catch (error) {
        console.warn('Failed to enumerate audio devices:', error);
      }
    };

    if (isOpen) {
      loadAudioDevices();
    }
  }, [isOpen]);

  // Update local settings when props change
  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleSave = () => {
    onSettingsChange(localSettings);
    onClose();
  };

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
    setLocalSettings(prev => ({ ...prev, theme: newTheme }));
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="modal-overlay animate-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="modal-content animate-in" role="dialog" aria-labelledby="settings-title">
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-4 dark:border-gray-700">
          <h2 id="settings-title" className="text-lg font-semibold text-gray-900 dark:text-white">
            Settings
          </h2>
          <button
            onClick={onClose}
            className="btn btn-ghost btn-icon"
            aria-label="Close settings"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6 py-4">
          {/* Display Name */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              <User className="h-4 w-4" />
              <span>Display Name</span>
            </label>
            <input
              type="text"
              value={localSettings.displayName || ''}
              onChange={(e) => setLocalSettings(prev => ({ ...prev, displayName: e.target.value }))}
              placeholder="Enter your name"
              className="input"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              This name will be used in the conversation transcript
            </p>
          </div>

          {/* Theme Selection */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              <Palette className="h-4 w-4" />
              <span>Theme</span>
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(['light', 'dark', 'system'] as const).map((themeOption) => (
                <button
                  key={themeOption}
                  onClick={() => handleThemeChange(themeOption)}
                  className={`btn text-sm ${
                    theme === themeOption ? 'btn-primary' : 'btn-secondary'
                  }`}
                >
                  {themeOption === 'system' ? 'System' : themeOption.charAt(0).toUpperCase() + themeOption.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Audio Device */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              <Mic className="h-4 w-4" />
              <span>Microphone</span>
            </label>
            <select
              value={localSettings.audioDeviceId || ''}
              onChange={(e) => setLocalSettings(prev => ({ ...prev, audioDeviceId: e.target.value }))}
              className="input"
            >
              <option value="">Default microphone</option>
              {audioDevices.map((device) => (
                <option key={device.deviceId} value={device.deviceId}>
                  {device.label || `Microphone ${device.deviceId.slice(0, 8)}...`}
                </option>
              ))}
            </select>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Select your preferred microphone for voice input
            </p>
          </div>

          {/* User Notes */}
          <div className="space-y-2">
            <label className="flex items-center space-x-2 text-sm font-medium text-gray-700 dark:text-gray-300">
              <FileText className="h-4 w-4" />
              <span>Notes</span>
            </label>
            <textarea
              value={localSettings.userNotes || ''}
              onChange={(e) => setLocalSettings(prev => ({ ...prev, userNotes: e.target.value }))}
              placeholder="Add your personal notes here..."
              rows={4}
              className="textarea"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Personal notes are stored locally on your device
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end space-x-3 border-t pt-4 dark:border-gray-700">
          <button
            onClick={onClose}
            className="btn btn-secondary"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="btn btn-primary"
          >
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
}