'use client';

import { useState } from 'react';
import { useInstallPrompt } from '@/components/pwa/InstallPrompt';
import { usePushNotifications } from '@/hooks/usePushNotifications';

export default function PWATestPage() {
  const { isInstallable, isInstalled, install } = useInstallPrompt();
  const { 
    isSupported: pushSupported, 
    isSubscribed, 
    subscribe, 
    unsubscribe, 
    sendTestNotification 
  } = usePushNotifications();
  
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  const handleInstall = async () => {
    addLog('Attempting to install...');
    const success = await install();
    addLog(success ? 'Installation successful!' : 'Installation failed or dismissed');
  };

  const handlePushSubscribe = async () => {
    addLog('Attempting to subscribe to push notifications...');
    const success = await subscribe();
    addLog(success ? 'Push subscription successful!' : 'Push subscription failed');
  };

  const handlePushUnsubscribe = async () => {
    addLog('Attempting to unsubscribe from push notifications...');
    const success = await unsubscribe();
    addLog(success ? 'Push unsubscription successful!' : 'Push unsubscription failed');
  };

  const handleTestNotification = async () => {
    addLog('Sending test notification...');
    await sendTestNotification();
    addLog('Test notification sent!');
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">PWA Test Page</h1>
        
        {/* Install Prompt Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Install Prompt</h2>
          <div className="space-y-2 mb-4">
            <p>Installable: {isInstallable ? '✅ Yes' : '❌ No'}</p>
            <p>Installed: {isInstalled ? '✅ Yes' : '❌ No'}</p>
          </div>
          <button
            onClick={handleInstall}
            disabled={!isInstallable || isInstalled}
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-300"
          >
            {isInstalled ? 'Already Installed' : isInstallable ? 'Install App' : 'Not Installable'}
          </button>
        </div>

        {/* Push Notifications Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Push Notifications</h2>
          <div className="space-y-2 mb-4">
            <p>Supported: {pushSupported ? '✅ Yes' : '❌ No'}</p>
            <p>Subscribed: {isSubscribed ? '✅ Yes' : '❌ No'}</p>
          </div>
          <div className="space-x-2">
            <button
              onClick={isSubscribed ? handlePushUnsubscribe : handlePushSubscribe}
              disabled={!pushSupported}
              className="bg-green-500 text-white px-4 py-2 rounded disabled:bg-gray-300"
            >
              {isSubscribed ? 'Unsubscribe' : 'Subscribe'}
            </button>
            {isSubscribed && (
              <button
                onClick={handleTestNotification}
                className="bg-purple-500 text-white px-4 py-2 rounded"
              >
                Send Test Notification
              </button>
            )}
          </div>
        </div>

        {/* Service Worker Section */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Service Worker</h2>
          <button
            onClick={() => {
              if ('serviceWorker' in navigator) {
                navigator.serviceWorker.getRegistration().then(reg => {
                  addLog(reg ? 'Service Worker is registered' : 'Service Worker not registered');
                });
              } else {
                addLog('Service Worker not supported');
              }
            }}
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Check Service Worker
          </button>
        </div>

        {/* Logs Section */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold mb-4">Activity Log</h2>
          <div className="bg-gray-100 p-4 rounded max-h-64 overflow-y-auto">
            {logs.length === 0 ? (
              <p className="text-gray-500">No activity yet...</p>
            ) : (
              logs.map((log, index) => (
                <div key={index} className="text-sm font-mono mb-1">
                  {log}
                </div>
              ))
            )}
          </div>
          <button
            onClick={() => setLogs([])}
            className="mt-2 text-gray-500 hover:text-gray-700 text-sm"
          >
            Clear Logs
          </button>
        </div>
      </div>
    </div>
  );
}
