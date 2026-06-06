'use client';

import { useState } from 'react';
import { createClient } from '@/shared/lib/supabase/client';
import { useAuthModal } from '../hooks/use-auth-modal';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import { cn } from '@/shared/lib/utils';

type Mode = 'sign_in' | 'sign_up';

export function AuthModal() {
  const { isOpen, close } = useAuthModal();
  const [mode, setMode] = useState<Mode>('sign_in');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error: err } =
      mode === 'sign_in'
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (err) {
      setError(err.message);
      return;
    }
    close();
  }

  async function handleGitHub() {
    await supabase.auth.signInWithOAuth({
      provider: 'github',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  }

  const inputClass = cn(
    'w-full px-4 py-2.5 rounded-xl text-sm outline-none',
    'bg-muted/60 border border-border',
    'text-(--color-foreground) placeholder:text-muted-foreground',
    'focus:border-(--color-primary)/50 transition-colors',
  );

  return (
    <Dialog open={isOpen} onOpenChange={open => !open && close()}>
      <DialogContent className="max-w-sm rounded-2xl bg-(--color-card) border-border p-8 shadow-2xl shadow-black/40 duration-150 ease-out">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-medium text-(--color-foreground)">
            {mode === 'sign_in' ? 'Welcome back' : 'Create account'}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {mode === 'sign_in'
              ? 'Sign in to access your library.'
              : 'Join to save favorites and track your reading.'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-3 mt-2">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            className={inputClass}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            className={inputClass}
          />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl text-sm font-medium bg-(--color-primary) text-(--color-primary-foreground) hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {loading ? '…' : mode === 'sign_in' ? 'Sign in' : 'Create account'}
          </button>
        </form>

        <div className="relative my-4 flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-xs text-muted-foreground">or</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        <button
          onClick={handleGitHub}
          className={cn(
            'w-full py-2.5 rounded-xl text-sm font-medium',
            'border border-border text-(--color-foreground)',
            'hover:bg-muted/60 transition-colors flex items-center justify-center gap-2',
          )}
        >
          <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden>
            <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
          </svg>
          Continue with GitHub
        </button>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          {mode === 'sign_in' ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => {
              setMode(m => (m === 'sign_in' ? 'sign_up' : 'sign_in'));
              setError(null);
            }}
            className="font-medium text-(--color-primary) hover:underline"
          >
            {mode === 'sign_in' ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </DialogContent>
    </Dialog>
  );
}
