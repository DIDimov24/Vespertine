'use client';

import { createContext, useState } from 'react';

export type AuthModalContextValue = {
  isOpen: boolean;
  open: () => void;
  close: () => void;
};

export const AuthModalContext = createContext<AuthModalContextValue>({
  isOpen: false,
  open: () => {},
  close: () => {},
});

export function AuthModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <AuthModalContext.Provider value={{ isOpen, open: () => setIsOpen(true), close: () => setIsOpen(false) }}>
      {children}
    </AuthModalContext.Provider>
  );
}
