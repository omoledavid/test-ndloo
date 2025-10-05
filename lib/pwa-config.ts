// PWA Configuration
// Modify these settings to enable/disable PWA features

export const PWA_CONFIG = {
  // Enable/disable PWA features
  enabled: true,
  
  // Service Worker settings
  serviceWorker: {
    enabled: true,
    scope: '/',
    updateCheckInterval: 60000, // 1 minute
  },
  
  // Install prompt settings
  installPrompt: {
    enabled: true,
    showAfterDelay: 3000, // 3 seconds
    dismissDuration: 7 * 24 * 60 * 60 * 1000, // 7 days
  },
  
  // Push notifications settings
  pushNotifications: {
    enabled: true,
    vapidPublicKey: process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY,
  },
  
  // Caching settings
  caching: {
    staticAssets: {
      enabled: true,
      maxAge: 31536000, // 1 year
    },
    apiResponses: {
      enabled: true,
      maxAge: 300, // 5 minutes
    },
    images: {
      enabled: true,
      maxAge: 31536000, // 1 year
    },
  },
  
  // Offline settings
  offline: {
    enabled: true,
    fallbackPage: '/offline',
    showOfflineIndicator: true,
  },
  
  // App settings
  app: {
    name: 'Ndloo Dating',
    shortName: 'Ndloo',
    description: 'More than just a match - Connect with meaningful relationships',
    themeColor: '#000000',
    backgroundColor: '#ffffff',
    display: 'standalone',
    orientation: 'portrait-primary',
  },
} as const;

// Type for PWA configuration
export type PWAConfig = typeof PWA_CONFIG;

// Helper function to check if PWA is enabled
export function isPWAEnabled(): boolean {
  return PWA_CONFIG.enabled;
}

// Helper function to check if a specific feature is enabled
export function isFeatureEnabled(feature: keyof PWAConfig): boolean {
  if (!PWA_CONFIG.enabled) return false;
  
  const featureConfig = PWA_CONFIG[feature];
  if (typeof featureConfig === 'object' && 'enabled' in featureConfig) {
    return featureConfig.enabled;
  }
  
  return true;
}
