import { useState, useEffect } from 'react';
import { UseMediaPermissionsReturn } from '../types';

export function useMediaPermissions(): UseMediaPermissionsReturn {
  const [hasPermission, setHasPermission] = useState(false);

  useEffect(() => {
    // Check initial permission state
    const checkPermission = async () => {
      try {
        if ('permissions' in navigator) {
          const result = await navigator.permissions.query({ name: 'microphone' as PermissionName });
          setHasPermission(result.state === 'granted');
          
          // Listen for permission changes
          result.addEventListener('change', () => {
            setHasPermission(result.state === 'granted');
          });
        }
      } catch (error) {
        console.warn('Error checking microphone permission:', error);
      }
    };

    checkPermission();
  }, []);

  const requestPermission = async (): Promise<boolean> => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      
      // Stop the stream immediately as we only needed permission
      stream.getTracks().forEach(track => track.stop());
      
      setHasPermission(true);
      return true;
    } catch (error) {
      console.warn('Microphone permission denied:', error);
      setHasPermission(false);
      return false;
    }
  };

  return {
    hasPermission,
    requestPermission,
  };
}