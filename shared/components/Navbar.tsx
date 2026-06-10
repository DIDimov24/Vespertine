'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import Logo from '@/public/vespertine-logo.png';
import { useRouter } from 'next/navigation';
import { parseAsString, useQueryState } from 'nuqs';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  useMotionValue,
} from 'framer-motion';
import { Moon, Sun, Search, ArrowRight } from 'lucide-react';
import { useTheme } from '../hooks/use-theme';
import { cn } from '@/shared/lib/utils';
import { createClient } from '@/shared/lib/supabase/client';
import { useAuthModal, UserAvatar } from '@/features/auth';
import { CartIcon } from '@/features/commerce';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [focused, setFocused] = useState(false);
  const router = useRouter();

  // Reflect the live search query (`?q=`) in the navbar input — so typing on
  // the search page updates the navbar too. Synced during render (React's
  // recommended pattern) and skipped while focused so it never clobbers what
  // the user is actively typing here.
  const [urlQuery] = useQueryState('q', parseAsString.withDefault(''));
  const [query, setQuery] = useState(urlQuery);
  const [prevUrlQuery, setPrevUrlQuery] = useState(urlQuery);
  if (urlQuery !== prevUrlQuery) {
    setPrevUrlQuery(urlQuery);
    if (!focused) setQuery(urlQuery);
  }

  const supabase = createClient();
  const { open: openAuthModal } = useAuthModal();
  const [user, setUser] = useState<{ id: string; email?: string } | null>(null);
  const [username, setUsername] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduce = useReducedMotion();
  const inputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const inputWidth = useMotionValue(220);
  const springWidth = useSpring(inputWidth, { stiffness: 300, damping: 28 });

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    inputWidth.set(focused ? 360 : 220);
  }, [focused, inputWidth]);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      if (!session) {
        setUsername(null);
        return;
      }
      supabase
        .from('profiles')
        .select('username')
        .eq('id', session.user.id)
        .single()
        .then(({ data }) => setUsername(data?.username ?? null));
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!focused) return;
    const onPointer = (e: PointerEvent) => {
      if (!formRef.current?.contains(e.target as Node)) setFocused(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [focused]);

  useEffect(() => {
    if (!dropdownOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setDropdownOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [dropdownOpen]);

  const trimmed = query.trim();
  const open = focused && trimmed.length > 0;

  const goToSearch = (q: string) => {
    const value = q.trim();
    if (!value) return;
    router.push(`/search?q=${encodeURIComponent(value)}`);
    setFocused(false);
    inputRef.current?.blur();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    goToSearch(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') setFocused(false);
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-6 pointer-events-none">
        <motion.nav
          className={cn(
            'flex items-center gap-2 sm:gap-4 px-3 sm:px-5 py-3 rounded-2xl border pointer-events-auto',
            'transition-[background-color,border-color,box-shadow] duration-300',
            scrolled
              ? 'bg-background/90 backdrop-blur-xl border-border shadow-xl'
              : 'bg-background/55 backdrop-blur-md border-border/50',
          )}
          style={{ width: 'min(880px, calc(100vw - 48px))' }}
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.1 }}
        >
          <Link
            href="/"
            className="group flex items-center gap-2 shrink-0 font-serif text-xl font-medium tracking-tight text-(--color-foreground) hover:text-(--color-primary) transition-colors"
          >
            <Image
              src={Logo}
              alt="Vespertine"
              width={28}
              height={28}
              priority
              className="size-7 object-contain not-dark:invert"
            />
            <span className="hidden sm:inline">Vespertine</span>
          </Link>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="flex-1 min-w-0 flex justify-center"
            role="search"
          >
            <motion.div
              className="relative flex items-center"
              style={{ width: springWidth, maxWidth: '100%' }}
            >
              <Search
                size={14}
                className="absolute left-3 text-muted-foreground pointer-events-none"
                aria-hidden
              />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onKeyDown={handleKeyDown}
                placeholder="Search books…"
                role="combobox"
                aria-expanded={open}
                aria-controls="nav-search-listbox"
                aria-autocomplete="list"
                className={cn(
                  'w-full pl-8 pr-3 py-1.5 rounded-xl text-sm outline-none',
                  'bg-muted/60 text-(--color-foreground)',
                  'placeholder:text-muted-foreground',
                  'border border-border/50',
                  'focus:border-(--color-primary)/40 focus:bg-muted',
                  'transition-[border-color,background-color]',
                )}
              />

              <AnimatePresence>
                {open && (
                  <motion.div
                    id="nav-search-listbox"
                    role="listbox"
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-popover shadow-2xl"
                  >
                    <button
                      type="button"
                      onMouseDown={e => e.preventDefault()}
                      onClick={() => goToSearch(trimmed)}
                      className="flex w-full items-center justify-between gap-2 px-3 py-2.5 text-left text-sm font-medium text-(--color-primary) hover:bg-muted/60"
                    >
                      <span className="truncate">Search for &ldquo;{trimmed}&rdquo;</span>
                      <ArrowRight size={14} aria-hidden />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </form>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className={cn(
                'p-2 rounded-lg transition-colors',
                'text-muted-foreground hover:text-(--color-foreground)',
                'hover:bg-muted/60',
              )}
              aria-label="Toggle theme"
            >
              <span className="block size-4" suppressHydrationWarning>
                {mounted ? (
                  theme === 'dark' ? (
                    <Sun size={16} />
                  ) : (
                    <Moon size={16} />
                  )
                ) : null}
              </span>
            </button>

            {user && <CartIcon />}

            {user ? (
              <div className="relative" ref={menuRef}>
                <button
                  onClick={() => setDropdownOpen(o => !o)}
                  className="flex items-center"
                  aria-label="User menu"
                >
                  <UserAvatar
                    username={username ?? user.email?.split('@')[0] ?? '?'}
                    size={8}
                  />
                </button>
                {dropdownOpen && (
                  <div className="absolute right-0 top-full mt-2 w-40 rounded-2xl border border-border bg-popover shadow-xl py-1 z-50">
                    <Link
                      href="/recommendations"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-(--color-foreground) hover:bg-muted/60"
                    >
                      For You
                    </Link>
                    <a
                      href="/library/me"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-(--color-foreground) hover:bg-muted/60"
                    >
                      My Library
                    </a>
                    <Link
                      href="/account/orders"
                      onClick={() => setDropdownOpen(false)}
                      className="block px-4 py-2 text-sm text-(--color-foreground) hover:bg-muted/60"
                    >
                      Payment History
                    </Link>
                    <button
                      onClick={async () => {
                        await supabase.auth.signOut();
                        setDropdownOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-sm text-(--color-foreground) hover:bg-muted/60"
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={openAuthModal}
                className={cn(
                  'px-3.5 py-1.5 rounded-xl text-sm font-medium',
                  'border border-border',
                  'text-(--color-foreground) hover:bg-muted/60',
                  'transition-colors',
                )}
              >
                Sign in
              </button>
            )}
          </div>
        </motion.nav>
      </div>
    </>
  );
}
