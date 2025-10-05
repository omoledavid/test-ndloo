"use client";
import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import { ReverbProvider } from "@/components/providers/ReverbProvider";
import { useAuthStore } from "@/store/useAuthStore";
import { PWAProvider } from "@/components/pwa";
import { PWADebug } from "@/components/pwa/PWADebug";
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const metadata: Metadata = {
  title: "Ndloo Dating",
  description: "More than just a match",
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  manifest: "/manifest.json",
  themeColor: "#000000",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Ndloo Dating",
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
    "msapplication-TileColor": "#000000",
    "msapplication-config": "/browserconfig.xml",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} antialiased`}>
        <ReverbProvider token={useAuthStore.getState().token || ""}>
          <PWAProvider>
            <Toaster
              toastOptions={{
                success: {
                  style: {
                    background: "#198754",
                    color: "white",
                  },
                },
                error: {
                  style: {
                    background: "#DC4C64",
                    color: "white",
                  },
                },
              }}
              position="top-right"
            />
            {children}
            <PWADebug />
          </PWAProvider>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                if ('serviceWorker' in navigator) {
                  window.addEventListener('load', function() {
                    navigator.serviceWorker.register('/sw.js')
                      .then(function(registration) {
                        console.log('SW registered: ', registration);
                      })
                      .catch(function(registrationError) {
                        console.log('SW registration failed: ', registrationError);
                      });
                  });
                }
              `,
            }}
          />
        </ReverbProvider>
      </body>
    </html>
  );
}
