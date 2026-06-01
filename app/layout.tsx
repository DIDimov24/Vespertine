import type { Metadata } from 'next';
import { ThemeProvider, Navbar, Footer } from '@/shared';
import './globals.css';

export const metadata: Metadata = {
  title: 'Vespertine',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="grain-overlay min-h-screen flex flex-col flex-1">
            <Navbar />
            <main className="flex-1 flex flex-col">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
