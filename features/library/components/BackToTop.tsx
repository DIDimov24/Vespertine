'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-12 right-12 z-50 flex h-10 w-10 animate-bounce items-center justify-center rounded-full bg-foreground text-background shadow-lg transition-opacity hover:opacity-80 cursor-pointer"
      aria-label="Back to top"
    >
      <ArrowUp size={18} />
    </button>
  );
}
