import type { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgressBar } from './ScrollProgressBar';

export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F0F7FF] dark:bg-[#0B1F3B] text-[#0B1F3B] dark:text-[#F0F7FF] antialiased selection:bg-[#DBEAFE] selection:text-[#2563EB] transition-colors duration-200">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
