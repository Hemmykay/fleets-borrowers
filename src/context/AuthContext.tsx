'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import type { User } from '@/lib/data';
import { BORROWER } from '@/lib/data';

interface AuthContextType {
  user: User | null;
  signIn: (email: string, opts?: { walletConnected?: boolean }) => void;
  signOut: () => void;
  connectWallet: () => void;
  signInOpen: boolean;
  setSignInOpen: (v: boolean) => void;
  toast: string | null;
  setToast: (v: string | null) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

const STORAGE_KEY = 'fleets_borrower_user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Restore user from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setUser(JSON.parse(saved));
    } catch {
      // ignore
    }
  }, []);

  // Persist user to localStorage whenever it changes
  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  const signIn = (email: string, opts?: { walletConnected?: boolean }) => {
    const newUser: User = {
      ...BORROWER,
      email,
      walletConnected: opts?.walletConnected ?? false,
    };
    setUser(newUser);
    setSignInOpen(false);
    setToast(opts?.walletConnected ? 'Signed in & wallet connected' : 'Signed in successfully');
  };

  const signOut = () => {
    setUser(null);
    setToast('Signed out');
  };

  const connectWallet = () => {
    if (!user) return;
    setUser({ ...user, walletConnected: true });
    setToast('Wallet connected');
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, connectWallet, signInOpen, setSignInOpen, toast, setToast }}>
      {children}
    </AuthContext.Provider>
  );
}
