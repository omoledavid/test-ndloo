import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Ndloo Dating',
    short_name: 'Ndloo',
    description: 'More than just a match - Connect with meaningful relationships',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#000000',
    orientation: 'portrait-primary',
    scope: '/',
    lang: 'en',
    categories: ['social', 'lifestyle', 'dating'],
    icons: [
      {
        src: '/icons/icon-72x72.png',
        sizes: '72x72',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icons/icon-96x96.png',
        sizes: '96x96',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icons/icon-128x128.png',
        sizes: '128x128',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icons/icon-144x144.png',
        sizes: '144x144',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icons/icon-152x152.png',
        sizes: '152x152',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icons/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icons/icon-384x384.png',
        sizes: '384x384',
        type: 'image/png',
        purpose: 'maskable'
      },
      {
        src: '/icons/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable'
      }
    ],
    screenshots: [
      {
        src: '/images/screenshot-mobile-1.png',
        sizes: '390x844',
        type: 'image/png',
        form_factor: 'narrow'
      },
      {
        src: '/images/screenshot-mobile-2.png',
        sizes: '390x844',
        type: 'image/png',
        form_factor: 'narrow'
      }
    ],
    shortcuts: [
      {
        name: 'Dashboard',
        short_name: 'Dashboard',
        description: 'Go to your dashboard',
        url: '/dashboard',
        icons: [
          {
            src: '/icons/shortcut-dashboard.png',
            sizes: '96x96',
            type: 'image/png'
          }
        ]
      },
      {
        name: 'Live Streams',
        short_name: 'Live',
        description: 'Watch live streams',
        url: '/dashboard/live',
        icons: [
          {
            src: '/icons/shortcut-live.png',
            sizes: '96x96',
            type: 'image/png'
          }
        ]
      },
      {
        name: 'Messages',
        short_name: 'Messages',
        description: 'Check your messages',
        url: '/dashboard/messages',
        icons: [
          {
            src: '/icons/shortcut-messages.png',
            sizes: '96x96',
            type: 'image/png'
          }
        ]
      }
    ]
  }
}
