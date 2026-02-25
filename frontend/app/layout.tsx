'use client';

import React, { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import { PredictionProvider } from '@/context/PredictionContext';
import '@/styles/globals.css';
import '@/styles/components.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>Credit Card Fraud Detection</title>
        <meta
          name="description"
          content="Advanced credit card fraud detection system using machine learning"
        />
      </head>
      <body className="bg-[#0f1419] text-foreground">
        <PredictionProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>
          <footer className="border-t border-[#2d3748] bg-[#0f1419] py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-400">
              <p>© 2026 Credit Card Fraud Detection System. All rights reserved.</p>
            </div>
          </footer>
        </PredictionProvider>
      </body>
    </html>
  );
}
