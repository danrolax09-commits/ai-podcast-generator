import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ai-podcast-generator',
  description: 'Convert text to podcast audio',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
