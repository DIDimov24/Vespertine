'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { cn } from '@/shared/lib/utils';

type Book3DProps = {
  cover: string;
  title: string;
  author: string;
  dominantColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  pageCount?: number;
  rotationY?: number;
  rotationX?: number;
  interactive?: boolean;
  trackWindow?: boolean;
  /** Caps the page-count depth scaling; lower keeps dense grids tidy. */
  maxDepthFactor?: number;
  /** Periodic specular glint sweeping across the cover (for a hero book). */
  sheenSweep?: boolean;
  /** Cursor-tracked specular highlight (foil/lenticular look) on the cover. */
  glare?: boolean;
  /** Front cover swings open on hover/tap, revealing the first page. */
  openable?: boolean;
  /** Text shown on the revealed inside page when `openable`. */
  blurb?: string;
  priority?: boolean;
  overrideRotateY?: MotionValue<number>;
  overrideRotateX?: MotionValue<number>;
  className?: string;
  layoutId?: string;
  rimLight?: boolean;
  onClick?: () => void;
};

const SIZES = {
  sm: { w: 90, h: 130, d: 26, fontSize: 9 },
  md: { w: 130, h: 190, d: 38, fontSize: 11 },
  lg: { w: 200, h: 290, d: 56, fontSize: 13 },
  xl: { w: 270, h: 390, d: 76, fontSize: 15 },
};

function depthFor(base: number, pageCount?: number, maxFactor = 2.4): number {
  if (!pageCount || pageCount <= 0) return base;
  const factor = Math.min(maxFactor, Math.max(0.45, Math.pow(pageCount / 350, 0.7)));
  return Math.round(base * factor);
}

function darken(hex: string, amount = 0.25): string {
  if (!hex?.startsWith('#')) return '#2a1f14';
  const n = parseInt(hex.replace('#', ''), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  const f = 1 - amount;
  const h = (v: number) =>
    Math.round(v * f)
      .toString(16)
      .padStart(2, '0');
  return `#${h(r)}${h(g)}${h(b)}`;
}

const PAGE_LINES_V = `repeating-linear-gradient(
  to right,
  #f7f2e6 0px, #f7f2e6 1.1px,
  #d8d1bd 1.1px, #d8d1bd 2.3px
)`;

const PAGE_LINES_H = `repeating-linear-gradient(
  to bottom,
  #f7f2e6 0px, #f7f2e6 1.1px,
  #d8d1bd 1.1px, #d8d1bd 2.3px
)`;

const FORE_EDGE_SHADE =
  'linear-gradient(to right, rgba(60,45,25,0.22) 0%, rgba(60,45,25,0) 22%, rgba(60,45,25,0) 78%, rgba(60,45,25,0.14) 100%)';
const HEAD_SHADE =
  'linear-gradient(to bottom, rgba(60,45,25,0.18) 0%, rgba(60,45,25,0) 35%)';
const TAIL_SHADE =
  'linear-gradient(to top, rgba(60,45,25,0.22) 0%, rgba(60,45,25,0) 40%)';

export function Book3D({
  cover,
  title,
  author,
  dominantColor = '#5c3a1e',
  size = 'md',
  pageCount,
  rotationY = -25,
  rotationX = 5,
  interactive = false,
  trackWindow = false,
  maxDepthFactor = 2.4,
  sheenSweep = false,
  glare = false,
  openable = false,
  blurb,
  priority = false,
  overrideRotateY,
  overrideRotateX,
  className,
  layoutId,
  rimLight = false,
  onClick,
}: Book3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [imgError, setImgError] = useState(false);
  const [open, setOpen] = useState(false);
  const { w: W, h: H, fontSize } = SIZES[size];
  const D = depthFor(SIZES[size].d, pageCount, maxDepthFactor);

  const mouseX = useMotionValue(rotationY);
  const mouseY = useMotionValue(rotationX);
  const springY = useSpring(mouseX, { stiffness: 400, damping: 16 });
  const springX = useSpring(mouseY, { stiffness: 400, damping: 16 });

  // Cursor position over the cover (percent), driving the holographic glare.
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.14) 26%, transparent 52%)`;

  const setGlare = (e: { clientX: number; clientY: number }, rect: DOMRect) => {
    glareX.set(Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)));
    glareY.set(Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)));
  };

  // tilts the book toward the pointer wherever it is
  useEffect(() => {
    if (!trackWindow || reduce) return;
    const clamp = (v: number) => Math.max(-1, Math.min(1, v));
    const onMove = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clamp((e.clientX - cx) / (window.innerWidth / 2));
      const dy = clamp((e.clientY - cy) / (window.innerHeight / 2));
      mouseX.set(rotationY + dx * 42);
      mouseY.set(rotationX - dy * 22);
      if (glare) setGlare(e, rect);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [trackWindow, reduce, rotationY, rotationX, glare]);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    if (glare) setGlare(e, rect);
    if (!interactive || trackWindow) return;
    const dx = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const dy = (e.clientY - rect.top - rect.height / 2) / rect.height;
    mouseX.set(rotationY + dx * 65);
    mouseY.set(rotationX - dy * 35);
  };

  const handleMouseEnter = () => {
    if (glare) glareOpacity.set(1);
    if (openable && !reduce) setOpen(true);
  };

  const handleMouseLeave = () => {
    if (openable) setOpen(false);
    glareOpacity.set(0);
    glareX.set(50);
    glareY.set(50);
    if (!interactive || trackWindow) return;
    mouseX.set(rotationY);
    mouseY.set(rotationX);
  };

  // Tap-to-toggle so touch devices (no hover) can still open the cover.
  const handleClick = () => {
    if (openable && !onClick && !reduce) setOpen(o => !o);
    onClick?.();
  };

  const spineColor = darken(dominantColor, 0.18);
  const backColor = darken(dominantColor, 0.32);

  const usesSpring = interactive || trackWindow;
  const rotY = overrideRotateY ?? (usesSpring ? springY : rotationY);
  const rotX = overrideRotateX ?? (usesSpring ? springX : rotationX);

  const faceBase: React.CSSProperties = {
    position: 'absolute',
    left: '50%',
    top: '50%',
  };

  return (
    <div
      ref={ref}
      className={cn('relative select-none', className)}
      style={{
        // Layout box tracks the cover, not the depth, so grids of mixed page
        // counts stay uniform; the spine simply extends into the surrounding gap.
        width: W + 30,
        height: H + 30,
        perspective: 1300,
        perspectiveOrigin: '50% 42%',
      }}
      onMouseMove={handlePointerMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      <div
        style={{
          position: 'absolute',
          bottom: 6,
          left: '50%',
          width: W * 0.92,
          height: 22,
          transform: 'translateX(-50%) scaleX(0.9)',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 72%)',
          filter: 'blur(11px)',
        }}
      />

      <motion.div
        layoutId={layoutId}
        style={{
          position: 'absolute',
          inset: 0,
          transformStyle: 'preserve-3d',
          rotateY: rotY,
          rotateX: rotX,
          cursor: onClick || openable ? 'pointer' : 'default',
        }}
        whileHover={interactive ? { scale: 1.03 } : undefined}
        transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      >
        {/* COVER LEAF — printed front + endpaper, hinged at the spine so it opens */}
        <motion.div
          style={{
            position: 'absolute',
            left: '50%',
            top: '50%',
            width: W,
            height: H,
            x: '-50%',
            y: '-50%',
            z: D / 2,
            transformStyle: 'preserve-3d',
            transformOrigin: '0% 50%',
          }}
          animate={{ rotateY: open ? -122 : 0 }}
          transition={
            open
              ? { type: 'spring', stiffness: 140, damping: 20 }
              : // Close with a tween so it never overshoots past 0 into the book
                // (which would punch the cover through the inside page).
                { type: 'tween', duration: 0.4, ease: [0.4, 0, 0.2, 1] }
          }
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              overflow: 'hidden',
              borderRadius: '2px 5px 5px 2px',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              boxShadow: rimLight
                ? 'inset -2px 0 7px rgba(0,0,0,0.28), inset 0 0 1px 1px rgba(255,255,255,0.28), 0 20px 55px rgba(0,0,0,0.55)'
                : 'inset -2px 0 7px rgba(0,0,0,0.22), 0 14px 40px rgba(0,0,0,0.4)',
            }}
          >
            {cover && !imgError ? (
              <Image
                src={cover}
                alt={title}
                fill
                sizes={`${W}px`}
                draggable={false}
                priority={priority}
                onError={() => setImgError(true)}
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: dominantColor,
                  padding: 16,
                }}
              >
                <span
                  style={{
                    color: 'rgba(255,255,255,0.85)',
                    fontSize,
                    textAlign: 'center',
                    fontFamily: 'Fraunces, Georgia, serif',
                    lineHeight: 1.4,
                  }}
                >
                  {title}
                </span>
              </div>
            )}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                background:
                  'linear-gradient(105deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 38%), linear-gradient(to right, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0) 7px)',
              }}
            />
            {glare && (
              <motion.div
                aria-hidden
                style={{
                  position: 'absolute',
                  inset: 0,
                  pointerEvents: 'none',
                  mixBlendMode: 'screen',
                  background: glareBg,
                  opacity: glareOpacity,
                }}
              />
            )}
            {sheenSweep && !reduce && (
              <motion.div
                aria-hidden
                initial={{ x: '-140%' }}
                animate={{ x: '140%' }}
                transition={{
                  duration: 1.15,
                  ease: 'easeInOut',
                  repeat: Infinity,
                  repeatDelay: 4.8,
                }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '65%',
                  height: '100%',
                  pointerEvents: 'none',
                  background:
                    'linear-gradient(105deg, transparent 0%, rgba(255,255,255,0.5) 50%, transparent 100%)',
                  mixBlendMode: 'screen',
                }}
              />
            )}
          </div>

          {openable && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                transform: 'rotateY(180deg)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                borderRadius: '5px 2px 2px 5px',
                background: `linear-gradient(125deg, ${darken(dominantColor, 0.5)}, ${darken(dominantColor, 0.68)})`,
                boxShadow: 'inset 0 0 26px rgba(0,0,0,0.5)',
              }}
            />
          )}
        </motion.div>

        {/* INSIDE PAGE — revealed once the cover swings open */}
        {openable && (
          <div
            style={{
              ...faceBase,
              width: W,
              height: H,
              transform: `translate(-50%, -50%) translateZ(${D / 2 - 5}px)`,
              borderRadius: '2px 6px 6px 2px',
              background: 'linear-gradient(120deg, #f8f3e7 0%, #efe7d4 100%)',
              boxShadow: 'inset 16px 0 22px -12px rgba(60,45,25,0.45)',
              padding: Math.round(W * 0.11),
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              overflow: 'hidden',
              color: '#3a2c1a',
              fontFamily: 'Fraunces, Georgia, serif',
            }}
          >
            <span
              style={{
                fontSize: Math.max(8, fontSize - 2),
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                opacity: 0.5,
              }}
            >
              {author}
            </span>
            <p
              style={{
                margin: 0,
                fontSize: Math.max(9, fontSize - 1),
                lineHeight: 1.5,
                opacity: 0.82,
                display: '-webkit-box',
                WebkitLineClamp: Math.max(4, Math.round(H / 26)),
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {blurb || title}
            </p>
            {onClick && (
              <span
                style={{
                  marginTop: 'auto',
                  alignSelf: 'flex-start',
                  fontSize: Math.max(9, fontSize - 1),
                  padding: '4px 12px',
                  borderRadius: 999,
                  background: dominantColor,
                  color: 'rgba(255,252,240,0.95)',
                  letterSpacing: '0.04em',
                }}
              >
                Read →
              </span>
            )}
          </div>
        )}

        <div
          style={{
            ...faceBase,
            width: W,
            height: H,
            background: backColor,
            borderRadius: '5px 2px 2px 5px',
            transform: `translate(-50%, -50%) translateZ(${-D / 2}px) rotateY(180deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'inset 2px 0 8px rgba(0,0,0,0.35)',
          }}
        >
          <span
            style={{
              color: 'rgba(255,255,255,0.18)',
              fontSize: 10,
              letterSpacing: '0.15em',
              fontFamily: 'Fraunces, serif',
            }}
          >
            VESPERTINE
          </span>
        </div>

        <div
          style={{
            ...faceBase,
            width: D,
            height: H,
            background: `linear-gradient(to right, rgba(255,255,255,0.14), rgba(0,0,0,0.32)), ${spineColor}`,
            transform: `translate(-50%, -50%) rotateY(-90deg) translateZ(${W / 2}px)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            boxShadow: 'inset 0 0 6px rgba(0,0,0,0.4)',
          }}
        >
          <span
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'rotate(180deg)',
              fontSize: Math.min(fontSize, D - 6),
              fontFamily: 'Fraunces, Georgia, serif',
              color: 'rgba(255,252,240,0.9)',
              maxHeight: H - 18,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              letterSpacing: '0.03em',
              padding: '0 2px',
            }}
          >
            {title} · {author}
          </span>
        </div>

        <div
          style={{
            ...faceBase,
            width: D,
            height: H,
            background: `${FORE_EDGE_SHADE}, ${PAGE_LINES_V}`,
            transform: `translate(-50%, -50%) rotateY(90deg) translateZ(${W / 2}px)`,
          }}
        />

        <div
          style={{
            ...faceBase,
            width: W,
            height: D,
            background: `${HEAD_SHADE}, ${PAGE_LINES_H}`,
            transform: `translate(-50%, -50%) rotateX(90deg) translateZ(${H / 2}px)`,
          }}
        />

        <div
          style={{
            ...faceBase,
            width: W,
            height: D,
            background: `${TAIL_SHADE}, ${PAGE_LINES_H}`,
            transform: `translate(-50%, -50%) rotateX(-90deg) translateZ(${H / 2}px)`,
          }}
        />
      </motion.div>
    </div>
  );
}
