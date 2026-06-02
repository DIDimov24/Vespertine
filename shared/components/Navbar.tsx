"use client"

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useSpring,
  useMotionValue,
} from 'framer-motion'
import { Moon, Sun, Search, ArrowRight } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { BOOKS } from '@/features/books'
import { searchBooks } from '@/shared/lib/search'
import { cn } from '@/shared/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog'

const MAX_SUGGESTIONS = 6

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [focused, setFocused] = useState(false)
  const [query, setQuery] = useState('')
  const [debounced, setDebounced] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1)
  const [signInOpen, setSignInOpen] = useState(false)
  const router = useRouter()
  const reduce = useReducedMotion()
  const inputRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const inputWidth = useMotionValue(220)
  const springWidth = useSpring(inputWidth, { stiffness: 300, damping: 28 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    inputWidth.set(focused ? 360 : 220)
  }, [focused, inputWidth])

  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 150)
    return () => clearTimeout(t)
  }, [query])

  // Close the dropdown when clicking outside the search form.
  useEffect(() => {
    if (!focused) return
    const onPointer = (e: PointerEvent) => {
      if (!formRef.current?.contains(e.target as Node)) setFocused(false)
    }
    document.addEventListener('pointerdown', onPointer)
    return () => document.removeEventListener('pointerdown', onPointer)
  }, [focused])

  const suggestions = debounced.trim()
    ? searchBooks(BOOKS, debounced).slice(0, MAX_SUGGESTIONS)
    : []

  const trimmed = query.trim()
  const open = focused && trimmed.length > 0

  const goToSearch = (q: string) => {
    const value = q.trim()
    if (!value) return
    router.push(`/search?q=${encodeURIComponent(value)}`)
    setFocused(false)
    inputRef.current?.blur()
  }

  const selectBook = (id: string) => {
    router.push(`/book/${id}`)
    setQuery('')
    setFocused(false)
    inputRef.current?.blur()
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (activeIndex >= 0 && suggestions[activeIndex]) {
      selectBook(suggestions[activeIndex].book.id)
    } else {
      goToSearch(trimmed)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open) return
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex(i => Math.min(i + 1, suggestions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex(i => Math.max(i - 1, -1))
    } else if (e.key === 'Escape') {
      setFocused(false)
    }
  }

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
            className="font-serif text-xl font-medium tracking-tight shrink-0 text-(--color-foreground) hover:text-(--color-primary) transition-colors"
          >
            Vespertine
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
                onChange={e => {
                  setQuery(e.target.value)
                  setActiveIndex(-1)
                }}
                onFocus={() => setFocused(true)}
                onKeyDown={handleKeyDown}
                placeholder="Search books…"
                role="combobox"
                aria-expanded={open}
                aria-controls="nav-search-listbox"
                aria-activedescendant={
                  activeIndex >= 0 ? `nav-search-option-${activeIndex}` : undefined
                }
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
                    className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-(--color-popover) shadow-2xl"
                  >
                    {suggestions.map((match, i) => (
                      <button
                        key={match.book.id}
                        type="button"
                        id={`nav-search-option-${i}`}
                        role="option"
                        aria-selected={i === activeIndex}
                        // Prevent the input from blurring before the click registers.
                        onMouseDown={e => e.preventDefault()}
                        onMouseEnter={() => setActiveIndex(i)}
                        onClick={() => selectBook(match.book.id)}
                        className={cn(
                          'flex w-full items-center gap-3 px-3 py-2 text-left transition-colors',
                          i === activeIndex ? 'bg-muted' : 'hover:bg-muted/60',
                        )}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={match.book.volumeInfo.imageLinks.thumbnail}
                          alt=""
                          className="h-12 w-8 shrink-0 rounded-sm object-cover"
                        />
                        <span className="min-w-0">
                          <span className="block truncate font-serif text-sm text-(--color-foreground)">
                            {match.book.volumeInfo.title}
                          </span>
                          <span className="block truncate text-xs text-muted-foreground">
                            {match.book.volumeInfo.authors.join(', ')}
                          </span>
                        </span>
                      </button>
                    ))}

                    <button
                      type="button"
                      onMouseDown={e => e.preventDefault()}
                      onClick={() => goToSearch(trimmed)}
                      className="flex w-full items-center justify-between gap-2 border-t border-border/60 px-3 py-2.5 text-left text-sm font-medium text-(--color-primary) hover:bg-muted/60"
                    >
                      <span className="truncate">
                        {suggestions.length > 0
                          ? `See all results for “${trimmed}”`
                          : `Search for “${trimmed}”`}
                      </span>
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
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              onClick={() => setSignInOpen(true)}
              className={cn(
                'px-3.5 py-1.5 rounded-xl text-sm font-medium',
                'border border-border',
                'text-(--color-foreground) hover:bg-muted/60',
                'transition-colors',
              )}
            >
              Sign in
            </button>
          </div>
        </motion.nav>
      </div>

      <Dialog open={signInOpen} onOpenChange={setSignInOpen}>
        <DialogContent className="max-w-sm rounded-2xl bg-(--color-card) border-border p-8">
          <DialogHeader>
            <DialogTitle className="font-serif text-2xl font-medium text-(--color-foreground)">
              Welcome back
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Sign in to access your library.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 mt-2">
            <input
              type="email"
              placeholder="Email"
              className={cn(
                'w-full px-4 py-2.5 rounded-xl text-sm outline-none',
                'bg-muted/60 border border-border',
                'text-(--color-foreground) placeholder:text-muted-foreground',
                'focus:border-(--color-primary)/50 transition-colors',
              )}
            />
            <input
              type="password"
              placeholder="Password"
              className={cn(
                'w-full px-4 py-2.5 rounded-xl text-sm outline-none',
                'bg-muted/60 border border-border',
                'text-(--color-foreground) placeholder:text-muted-foreground',
                'focus:border-(--color-primary)/50 transition-colors',
              )}
            />
            <button className="w-full py-2.5 rounded-xl text-sm font-medium bg-(--color-primary) text-(--color-primary-foreground) hover:opacity-90 transition-opacity">
              Sign in
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
