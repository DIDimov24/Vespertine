'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Book3D, useDominantColor } from '@/features/books';
import type { Book } from '@/features/books';
import { rememberCover } from '@/shared/lib/shared-cover';
import { cn } from '@/shared/lib/utils';

export function FeaturedHero({ book }: { book: Book }) {
  const { volumeInfo } = book;
  const router = useRouter();
  const color = useDominantColor(volumeInfo.imageLinks.thumbnail, book.dominantColor);
  const containerRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  const scrollRotY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const scrollRotX = useTransform(scrollYProgress, [0, 1], [5, -7]);
  const bookParallax = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textParallax = useTransform(scrollYProgress, [0, 1], [0, 48]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mouseRotY = useTransform(rawX, [-1, 1], [-46, -4]);
  const mouseRotX = useTransform(rawY, [-1, 1], [10, -6]);
  const springMouseY = useSpring(mouseRotY, { stiffness: 90, damping: 18 });
  const springMouseX = useSpring(mouseRotX, { stiffness: 90, damping: 18 });

  const idle = useMotionValue(0);
  // Entrance: book swings in from a near-edge-on spine angle, then settles.
  const intro = useMotionValue(reduce ? 0 : -60);
  const rotateY = useTransform(
    () => springMouseY.get() + scrollRotY.get() + idle.get() + intro.get(),
  );
  const rotateX = useTransform(() => springMouseX.get() + scrollRotX.get());

  useEffect(() => {
    if (reduce) return;
    const controls = animate(intro, 0, { duration: 1.15, ease: [0.16, 1, 0.3, 1] });
    return () => controls.stop();
  }, [reduce, intro]);

  useEffect(() => {
    if (reduce) return;
    let frame = 0;
    let raf = 0;
    const animate = () => {
      frame += 0.008;
      idle.set(Math.sin(frame) * 5);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [reduce, idle]);

  useEffect(() => {
    if (reduce) return;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const onMove = (e: MouseEvent) => {
      const el = coverRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      rawX.set(clamp((e.clientX - cx) / (window.innerWidth / 2)));
      rawY.set(clamp((e.clientY - cy) / (window.innerHeight / 2)));
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduce, rawX, rawY]);

  const handoffCover = () => {
    const el = coverRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    rememberCover(book.id, {
      top: r.top,
      left: r.left,
      width: r.width,
      height: r.height,
    });
  };

  const openBook = () => {
    handoffCover();
    router.push(`/book/${book.id}`);
  };

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-svh items-center overflow-hidden px-8 pb-20 pt-28 md:px-16 lg:px-24"
    >
      {color && (
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{
            background: `radial-gradient(ellipse 55% 65% at 28% 50%, ${color.hex}20 0%, transparent 65%)`,
          }}
        />
      )}

      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(var(--color-foreground) 1px, transparent 1px),
            linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 lg:grid-cols-2">
        <motion.div
          ref={coverRef}
          className="relative flex justify-center lg:justify-end"
          style={reduce ? undefined : { y: bookParallax }}
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, x: -50, scale: 0.92, filter: 'blur(10px)' }
          }
          animate={
            reduce ? { opacity: 1 } : { opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }
          }
          transition={{
            default: { type: 'spring', stiffness: 80, damping: 20, delay: 0.15 },
            filter: { duration: 1.0, ease: 'easeOut', delay: 0.15 },
          }}
        >
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
            style={{ background: `${color?.hex ?? '#5c3a1e'}40` }}
            aria-hidden
          />
          <Book3D
            cover={volumeInfo.imageLinks.thumbnail}
            title={volumeInfo.title}
            author={volumeInfo.authors[0]}
            dominantColor={color?.hex}
            size="xl"
            pageCount={volumeInfo.pageCount}
            overrideRotateY={reduce ? scrollRotY : rotateY}
            overrideRotateX={reduce ? scrollRotX : rotateX}
            rotationX={5}
            rimLight
            sheenSweep
            glare
            openable
            priority
            blurb={volumeInfo.description}
            onClick={openBook}
          />
        </motion.div>

        <motion.div
          className="space-y-6"
          style={reduce ? undefined : { y: textParallax }}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 80, damping: 20, delay: 0.35 }}
        >
          <span className="text-xs font-medium tracking-[0.18em] uppercase text-muted-foreground">
            Book of the Week
          </span>

          <div>
            <h1 className="font-serif text-5xl md:text-6xl font-medium leading-[1.05] tracking-tight text-(--color-foreground) mb-3 text-balance">
              {volumeInfo.title}
            </h1>
            <p className="font-serif italic text-xl text-muted-foreground">
              {volumeInfo.authors.join(', ')}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-12 h-px bg-(--color-primary)/60" />
            <span className="text-xs text-muted-foreground">
              {[volumeInfo.publishedDate.slice(0, 4), volumeInfo.categories[0]]
                .filter(Boolean)
                .join(' · ')}
            </span>
          </div>

          <p className="text-muted-foreground leading-relaxed max-w-md text-balance text-[15px]">
            {volumeInfo.description.slice(0, 240)}…
          </p>

          <div className="flex items-center gap-4 pt-2">
            <Link
              href={`/book/${book.id}`}
              onClick={handoffCover}
              className={cn(
                'inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-medium',
                'bg-(--color-primary) text-(--color-primary-foreground)',
                'hover:opacity-90 transition-opacity',
              )}
            >
              <BookOpen size={15} />
              Explore book
            </Link>
            <Link
              href="/library"
              className={cn(
                'inline-flex items-center gap-2 text-sm',
                'text-muted-foreground hover:text-(--color-foreground)',
                'transition-colors',
              )}
            >
              Browse library <ArrowRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
