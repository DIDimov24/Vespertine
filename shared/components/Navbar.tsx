"use client"

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, useSpring, useMotionValue } from 'framer-motion'
import { Moon, Sun, Search } from 'lucide-react'
import { useTheme } from './ThemeProvider'
import { BOOKS } from '@/features/books'
import { cn } from '@/shared/lib/utils'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog'

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [focused, setFocused] = useState(false)
  const [query, setQuery] = useState('')
  const [signInOpen, setSignInOpen] = useState(false)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  const inputWidth = useMotionValue(220)
  const springWidth = useSpring(inputWidth, { stiffness: 300, damping: 28 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    inputWidth.set(focused ? 320 : 220)
  }, [focused, inputWidth])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    const found = BOOKS.find(b =>
      b.volumeInfo.title.toLowerCase().includes(query.toLowerCase())
    )
    if (found) {
      router.push(`/book/${found.id}`)
      setQuery('')
      inputRef.current?.blur()
    }
  }

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-6 pointer-events-none">
        <motion.nav
          className={cn(
            'flex items-center gap-4 px-5 py-3 rounded-2xl border pointer-events-auto',
            'transition-[background-color,border-color,box-shadow] duration-300',
            scrolled
              ? 'bg-background/90 backdrop-blur-xl border-border shadow-xl'
              : 'bg-background/55 backdrop-blur-md border-border/50'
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

          <form onSubmit={handleSearch} className="flex-1 flex justify-center">
            <motion.div
              className="relative flex items-center"
              style={{ width: springWidth }}
            >
              <Search
                size={14}
                className="absolute left-3 text-muted-foreground pointer-events-none"
              />
              <input
                ref={inputRef}
                value={query}
                onChange={e => setQuery(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                placeholder="Search books…"
                className={cn(
                  'w-full pl-8 pr-3 py-1.5 rounded-xl text-sm outline-none',
                  'bg-muted/60 text-(--color-foreground)',
                  'placeholder:text-muted-foreground',
                  'border border-border/50',
                  'focus:border-(--color-primary)/40 focus:bg-muted',
                  'transition-[border-color,background-color]'
                )}
              />
            </motion.div>
          </form>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className={cn(
                'p-2 rounded-lg transition-colors',
                'text-muted-foreground hover:text-(--color-foreground)',
                'hover:bg-muted/60'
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
                'transition-colors'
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
                'focus:border-(--color-primary)/50 transition-colors'
              )}
            />
            <input
              type="password"
              placeholder="Password"
              className={cn(
                'w-full px-4 py-2.5 rounded-xl text-sm outline-none',
                'bg-muted/60 border border-border',
                'text-(--color-foreground) placeholder:text-muted-foreground',
                'focus:border-(--color-primary)/50 transition-colors'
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
