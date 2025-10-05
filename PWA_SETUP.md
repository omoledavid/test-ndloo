# PWA Setup Guide for Ndloo

This document explains how the Progressive Web App (PWA) features have been integrated into your Next.js application and how to manage them.

## Overview

The PWA implementation includes:
- Web App Manifest for app-like installation
- Service Worker for offline functionality and caching
- Install prompt for "Add to Home Screen"
- Push notification support
- Proper HTTP headers for PWA compliance

## Files Added/Modified

### New Files
- `app/manifest.ts` - Web app manifest configuration
- `public/sw.js` - Service worker script
- `components/pwa/InstallPrompt.tsx` - Install prompt component
- `components/pwa/PWAProvider.tsx` - PWA context provider
- `components/pwa/index.ts` - PWA components export
- `hooks/usePushNotifications.tsx` - Push notification hook
- `app/api/push/subscribe/route.ts` - Push subscription API
- `app/api/push/unsubscribe/route.ts` - Push unsubscription API
- `app/api/push/send-test/route.ts` - Test push notification API

### Modified Files
- `next.config.ts` - Added PWA headers and caching configuration
- `app/layout.tsx` - Added PWA metadata and service worker registration

## Configuration

### 1. Web App Manifest

The manifest is automatically generated from `app/manifest.ts`. It includes:
- App name and description
- Icons for different sizes
- Theme colors
- Display mode (standalone)
- Shortcuts for quick access

### 2. Service Worker

The service worker (`public/sw.js`) provides:
- Static asset caching
- API response caching
- Offline functionality
- Background sync
- Push notification handling

### 3. Install Prompt

The install prompt appears automatically when:
- The app meets PWA criteria
- User hasn't dismissed it recently
- App isn't already installed

## Usage

### Basic PWA Features

The PWA features are automatically enabled. No changes to existing code are required.

### Install Prompt

To customize the install prompt, wrap your app with the PWAProvider:

```tsx
import { PWAProvider } from '@/components/pwa';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <PWAProvider 
          showInstallPrompt={true}
          onInstall={() => console.log('App installed!')}
          onDismiss={() => console.log('Install dismissed')}
        >
          {children}
        </PWAProvider>
      </body>
    </html>
  );
}
```

### Push Notifications

To use push notifications in your components:

```tsx
import { usePushNotifications } from '@/hooks/usePushNotifications';

function MyComponent() {
  const {
    isSupported,
    isSubscribed,
    subscribe,
    unsubscribe,
    sendTestNotification
  } = usePushNotifications();

  return (
    <div>
      {isSupported && (
        <button onClick={isSubscribed ? unsubscribe : subscribe}>
          {isSubscribed ? 'Disable' : 'Enable'} Notifications
        </button>
      )}
    </div>
  );
}
```

## Environment Variables

Add these to your `.env.local` file for push notifications:

```env
NEXT_PUBLIC_VAPID_PUBLIC_KEY=your_vapid_public_key
VAPID_PRIVATE_KEY=your_vapid_private_key
VAPID_EMAIL=your_email@example.com
```

## Icons Required

The PWA expects these icon files in the `public/icons/` directory:

- `icon-72x72.png`
- `icon-96x96.png`
- `icon-128x128.png`
- `icon-144x144.png`
- `icon-152x152.png`
- `icon-192x192.png`
- `icon-384x384.png`
- `icon-512x512.png`
- `badge-72x72.png`
- `shortcut-dashboard.png`
- `shortcut-live.png`
- `shortcut-messages.png`

## Screenshots (Optional)

For better app store listings, add these files to `public/images/`:

- `screenshot-mobile-1.png` (390x844)
- `screenshot-mobile-2.png` (390x844)

## Enabling/Disabling PWA Features

### Disable Install Prompt

```tsx
<PWAProvider showInstallPrompt={false}>
  {children}
</PWAProvider>
```

### Disable Service Worker

Remove or comment out the service worker registration script in `app/layout.tsx`:

```tsx
// Comment out this script to disable service worker
{/* <script dangerouslySetInnerHTML={{...}} /> */}
```

### Disable Push Notifications

Remove the push notification API routes and don't use the `usePushNotifications` hook.

## Testing PWA Features

### Local Testing

1. Build the app: `npm run build`
2. Start the production server: `npm start`
3. Open in Chrome and check:
   - Application tab in DevTools
   - Manifest section
   - Service Workers section
   - Lighthouse audit for PWA score

### Install Prompt Testing

1. Open the app in Chrome
2. Look for the install button in the address bar
3. Or use the custom install prompt component

### Offline Testing

1. Open DevTools → Network tab
2. Check "Offline" checkbox
3. Refresh the page - it should still work

## Troubleshooting

### Service Worker Not Registering

- Check browser console for errors
- Ensure `sw.js` is accessible at `/sw.js`
- Verify the service worker registration script is included

### Install Prompt Not Showing

- Check if the app meets PWA criteria
- Verify manifest is valid
- Check if user has already dismissed the prompt

### Push Notifications Not Working

- Verify VAPID keys are set correctly
- Check browser notification permissions
- Ensure the push subscription API is working

## Browser Support

- Chrome/Edge: Full PWA support
- Firefox: Good PWA support
- Safari: Limited PWA support (iOS 11.3+)
- Mobile browsers: Varies by platform

## Security Considerations

- Service worker has access to all network requests
- Push notifications require HTTPS in production
- Manifest icons should be optimized and secure

## Performance Impact

- Service worker adds minimal overhead
- Caching improves performance
- Install prompt only shows when appropriate
- Push notifications are opt-in

## Maintenance

- Update service worker version when making changes
- Test PWA features after major updates
- Monitor push notification delivery rates
- Keep icons and manifest up to date

## Support

For issues with PWA implementation, check:
1. Browser console for errors
2. Network tab for failed requests
3. Application tab for service worker status
4. Lighthouse audit for PWA compliance
