import { UserSettings } from '../types';

// Storage keys
const STORAGE_KEYS = {
  THEME: 'echo-console-theme',
  USER_SETTINGS: 'echo-console-user-settings',
  TRANSCRIPT: 'echo-console-transcript',
} as const;

// User Settings
export const getUserSettings = (): UserSettings => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_SETTINGS);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.warn('Error loading user settings:', error);
  }
  
  return {
    theme: 'system',
    displayName: '',
    audioDeviceId: '',
    userNotes: '',
  };
};

export const saveUserSettings = (settings: UserSettings): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.USER_SETTINGS, JSON.stringify(settings));
  } catch (error) {
    console.warn('Error saving user settings:', error);
  }
};

// Theme
export const getTheme = (): 'light' | 'dark' | 'system' => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME);
    if (stored && ['light', 'dark', 'system'].includes(stored)) {
      return stored as 'light' | 'dark' | 'system';
    }
  } catch (error) {
    console.warn('Error loading theme:', error);
  }
  
  return 'system';
};

export const saveTheme = (theme: 'light' | 'dark' | 'system'): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.warn('Error saving theme:', error);
  }
};

// Clear all stored data
export const clearAllData = (): void => {
  try {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
  } catch (error) {
    console.warn('Error clearing stored data:', error);
  }
};

// Check if storage is available
export const isStorageAvailable = (): boolean => {
  try {
    const test = '__storage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
};