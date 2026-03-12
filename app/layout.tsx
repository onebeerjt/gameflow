import type { Metadata } from 'next';
import '@fontsource/manrope/500.css';
import '@fontsource/manrope/700.css';
import '@fontsource/rajdhani/500.css';
import '@fontsource/rajdhani/600.css';
import '@fontsource/rajdhani/700.css';
import './globals.css';

export const metadata: Metadata = {
  title: 'GameFlow | What game should I watch right now?',
  description: 'A premium sports attention engine that surfaces the best live game right now.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <div className="arena-noise" />
        {children}
      </body>
    </html>
  );
}
