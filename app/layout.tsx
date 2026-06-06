import type { Metadata } from 'next';
import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { ThemeProvider, Navbar, Footer, DuskAmbience } from '@/shared';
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
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body>
        <NuqsAdapter>
          <ThemeProvider>
            <AuthModalProvider>
              <CartProvider>
                <div className="grain-overlay min-h-screen flex flex-col flex-1">
                  <DuskAmbience />
                  <Navbar />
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
