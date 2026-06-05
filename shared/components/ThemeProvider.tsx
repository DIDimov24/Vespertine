'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useServerInsertedHTML } from 'next/navigation';

type Theme = 'light' | 'dark';

const STORAGE_KEY = 'theme';
const DEFAULT: Theme = 'dark';

// Runs before hydration via useServerInsertedHTML - not in React's render tree.
const INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('${STORAGE_KEY}')||'${DEFAULT}';document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}})()`;

const ThemeCtx = createContext<{ theme: Theme; toggleTheme: () => void }>({
  theme: DEFAULT,
  toggleTheme: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useServerInsertedHTML(() => (
    <script key="theme-init" dangerouslySetInnerHTML={{ __html: INIT_SCRIPT }} />
  ));

  const [theme, setTheme] = useState<Theme>(DEFAULT);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const t: Theme = stored === 'light' || stored === 'dark' ? stored : DEFAULT;
    setTheme(t);
    document.documentElement.classList.toggle('dark', t === 'dark');
  }, []);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {}
    document.documentElement.classList.toggle('dark', next === 'dark');
  };

  return <ThemeCtx.Provider value={{ theme, toggleTheme }}>{children}</ThemeCtx.Provider>;
}

export function useTheme() {
  return useContext(ThemeCtx);
}
