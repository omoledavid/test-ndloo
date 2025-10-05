'use client';

import { useEffect, useState } from 'react';

export function PWADebug() {
  const [debugInfo, setDebugInfo] = useState<any>({});

  useEffect(() => {
    const checkPWAStatus = () => {
      const info: any = {
        serviceWorkerSupported: 'serviceWorker' in navigator,
        pushManagerSupported: 'PushManager' in window,
        isStandalone: window.matchMedia('(display-mode: standalone)').matches,
        isIOSStandalone: (window.navigator as any).standalone === true,
        userAgent: navigator.userAgent,
        protocol: window.location.protocol,
        hostname: window.location.hostname,
      };

      // Check if beforeinstallprompt event has fired
      let beforeInstallPromptFired = false;
      const checkEvent = () => {
        beforeInstallPromptFired = true;
        info.beforeInstallPromptFired = true;
        setDebugInfo({ ...info });
      };

      window.addEventListener('beforeinstallprompt', checkEvent);

      // Check manifest
      fetch('/manifest.json')
        .then(response => response.json())
        .then(manifest => {
          info.manifest = manifest;
          setDebugInfo({ ...info });
        })
        .catch(error => {
          info.manifestError = error.message;
          setDebugInfo({ ...info });
        });

      // Check service worker
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.getRegistration()
          .then(registration => {
            info.serviceWorkerRegistered = !!registration;
            info.serviceWorkerScope = registration?.scope;
            setDebugInfo({ ...info });
          })
          .catch(error => {
            info.serviceWorkerError = error.message;
            setDebugInfo({ ...info });
          });
      }

      // Check install prompt dismissal
      const dismissed = localStorage.getItem('install-prompt-dismissed');
      if (dismissed) {
        const dismissedTime = parseInt(dismissed);
        const now = Date.now();
        const daysSinceDismissed = (now - dismissedTime) / (1000 * 60 * 60 * 24);
        info.installPromptDismissed = true;
        info.daysSinceDismissed = daysSinceDismissed;
        info.willShowAgain = daysSinceDismissed >= 7;
      }

      setDebugInfo({ ...info });

      return () => {
        window.removeEventListener('beforeinstallprompt', checkEvent);
      };
    };

    const cleanup = checkPWAStatus();
    return cleanup;
  }, []);

  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 bg-black text-white p-4 rounded-lg max-w-sm text-xs">
      <h3 className="font-bold mb-2">PWA Debug Info</h3>
      <div className="space-y-1">
        <div>SW Supported: {debugInfo.serviceWorkerSupported ? '✅' : '❌'}</div>
        <div>Push Supported: {debugInfo.pushManagerSupported ? '✅' : '❌'}</div>
        <div>Standalone: {debugInfo.isStandalone ? '✅' : '❌'}</div>
        <div>iOS Standalone: {debugInfo.isIOSStandalone ? '✅' : '❌'}</div>
        <div>HTTPS: {debugInfo.protocol === 'https:' ? '✅' : '❌'}</div>
        <div>SW Registered: {debugInfo.serviceWorkerRegistered ? '✅' : '❌'}</div>
        <div>Manifest: {debugInfo.manifest ? '✅' : '❌'}</div>
        <div>Before Install Fired: {debugInfo.beforeInstallPromptFired ? '✅' : '❌'}</div>
        {debugInfo.installPromptDismissed && (
          <div>Dismissed: {debugInfo.daysSinceDismissed?.toFixed(1)} days ago</div>
        )}
        {debugInfo.manifestError && (
          <div className="text-red-400">Manifest Error: {debugInfo.manifestError}</div>
        )}
        {debugInfo.serviceWorkerError && (
          <div className="text-red-400">SW Error: {debugInfo.serviceWorkerError}</div>
        )}
      </div>
    </div>
  );
}
