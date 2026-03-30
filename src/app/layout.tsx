
import React from 'react';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import PageWrapper from '@/components/PageWrapper';
import './globals.css';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="flex h-screen bg-gray-100">
          <Sidebar />
          <div className="flex-1 flex flex-col">
            <Header />
            <PageWrapper>
              {children}
            </PageWrapper>
          </div>
        </div>
      </body>
    </html>
  );
}
