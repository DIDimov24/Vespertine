import type { Metadata } from 'next';
import { Suspense } from 'react';
import { ThemeProvider } from 'next-themes';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { Navbar, Footer, DuskAmbience } from '@/shared';
import { AuthModal, AuthModalProvider } from '@/features/auth';
import { CartProvider } from '@/features/commerce';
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
        <NuqsAdapter>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
            <AuthModalProvider>
              <CartProvider>
                <div className="grain-overlay min-h-screen flex flex-col flex-1">
                  <DuskAmbience />
                  <Suspense fallback={null}>
                    <Navbar />
                  </Suspense>
                  <main className="flex-1 flex flex-col">{children}</main>
                  <Footer />
                </div>
                <AuthModal />
              </CartProvider>
            </AuthModalProvider>
          </ThemeProvider>
        </NuqsAdapter>
      </body>
    </html>
  );
}
