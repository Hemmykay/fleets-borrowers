import type { Metadata } from 'next';
import '../index.css';
import { AuthProvider } from '@/context/AuthContext';
import { NavbarWrapper } from '@/components/NavbarWrapper';
import { FooterWrapper } from '@/components/FooterWrapper';
import { SignInWrapper } from '@/components/SignInWrapper';
import { ToastWrapper } from '@/components/ToastWrapper';

export const metadata: Metadata = {
  title: 'Fleets — Borrower Portal',
  description: 'Vehicle financing for African transport operators',
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <NavbarWrapper/>
          <main style={{ flex: 1 }}>
            {children}
          </main>
          <FooterWrapper/>
          <SignInWrapper/>
          <ToastWrapper/>
        </AuthProvider>
      </body>
    </html>
  );
}
