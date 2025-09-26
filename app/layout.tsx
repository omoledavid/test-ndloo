"use client";
import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";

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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body className={`${sora.variable} antialiased`}>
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
      </body>
    </html>
  );
}
