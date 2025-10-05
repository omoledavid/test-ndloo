'use client';

import { useEffect, useState } from 'react';
import { InstallPrompt } from './InstallPrompt';

interface PWAProviderProps {
  children: React.ReactNode;
  showInstallPrompt?: boolean;
  onInstall?: () => void;
  onDismiss?: () => void;
}

export function PWAProvider({ 
  children, 
  showInstallPrompt = true,
  onInstall,
  onDismiss 
}: PWAProviderProps) {
  const [isOnline, setIsOnline] = useState(true);
  const [updateAvailable, setUpdateAvailable] = useState(false);

  useEffect(() => {
    // Handle online/offline status
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Check initial online status
    setIsOnline(navigator.onLine);

    // Handle service worker updates
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        setUpdateAvailable(true);
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleUpdate = () => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then((registration) => {
        if (registration && registration.waiting) {
          registration.waiting.postMessage({ type: 'SKIP_WAITING' });
          window.location.reload();
        }
      });
    }
  };

  return (
    <>
      {children}
      
      {/* Install Prompt */}
      {showInstallPrompt && (
        <InstallPrompt 
          onInstall={onInstall}
          onDismiss={onDismiss}
        />
      )}

      {/* Update Available Banner */}
      {updateAvailable && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-blue-600 text-white p-2 text-center">
          <div className="flex items-center justify-center space-x-2">
            <span className="text-sm">Update available!</span>
            <button
              onClick={handleUpdate}
              className="text-sm underline hover:no-underline"
            >
              Reload
            </button>
          </div>
        </div>
      )}

      {/* Offline Indicator */}
      {!isOnline && (
        <div className="fixed top-0 left-0 right-0 z-50 bg-yellow-600 text-white p-2 text-center">
          <span className="text-sm">You're offline. Some features may be limited.</span>
        </div>
      )}
    </>
  );
}
