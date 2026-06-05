'use client';

import { useRef } from 'react';
import { motion, MotionValue, useMotionValue, useSpring } from 'framer-motion';
import { cn } from '@/shared/lib/utils';

type Book3DProps = {
  cover: string;
  title: string;
  author: string;
  dominantColor?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  rotationY?: number;
  rotationX?: number;
  interactive?: boolean;
  overrideRotateY?: MotionValue<number>;
  overrideRotateX?: MotionValue<number>;
  className?: string;
  layoutId?: string;
  /** Adds a bright rim + deeper drop shadow for stronger cover contrast. */
  rimLight?: boolean;
  onClick?: () => void;
};

const SIZES = {
  sm: { w: 90, h: 130, d: 16, fontSize: 9 },
  md: { w: 130, h: 190, d: 24, fontSize: 11 },
  lg: { w: 200, h: 290, d: 34, fontSize: 13 },
  xl: { w: 270, h: 390, d: 48, fontSize: 15 },
};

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

const PAGE_GRADIENT = `repeating-linear-gradient(
  to bottom,
  rgba(255,252,240,0.95) 0px,
  rgba(255,252,240,0.95) 1px,
  rgba(230,225,210,0.3) 1px,
  rgba(230,225,210,0.3) 2px
)`;

const PAGE_GRADIENT_H = `repeating-linear-gradient(
  to right,
  rgba(255,252,240,0.95) 0px,
  rgba(255,252,240,0.95) 1px,
  rgba(230,225,210,0.3) 1px,
  rgba(230,225,210,0.3) 2px
)`;

export function Book3D({
  cover,
  title,
  author,
  dominantColor = '#5c3a1e',
  size = 'md',
  rotationY = -25,
  rotationX = 5,
  interactive = false,
  overrideRotateY,
  overrideRotateX,
  className,
  layoutId,
  rimLight = false,
  onClick,
}: Book3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { w: W, h: H, d: D, fontSize } = SIZES[size];

  const mouseX = useMotionValue(rotationY);
  const mouseY = useMotionValue(rotationX);
  const springY = useSpring(mouseX, { stiffness: 300, damping: 22 });
  const springX = useSpring(mouseY, { stiffness: 300, damping: 22 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - rect.left - rect.width / 2) / rect.width;
    const dy = (e.clientY - rect.top - rect.height / 2) / rect.height;
    mouseX.set(rotationY + dx * 40);
    mouseY.set(rotationX - dy * 18);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    mouseX.set(rotationY);
    mouseY.set(rotationX);
  };

  const spineColor = darken(dominantColor, 0.15);
  const backColor = darken(dominantColor, 0.3);

  const rotY = overrideRotateY ?? (interactive ? springY : rotationY);
  const rotX = overrideRotateX ?? (interactive ? springX : rotationX);

  return (
    <div
      ref={ref}
      className={cn('relative select-none', className)}
      style={{
        width: W + D + 20,
        height: H + D + 20,
        perspective: 1400,
        perspectiveOrigin: '50% 40%',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
    >
      <div
        style={{
          position: 'absolute',
          bottom: 4,
          left: D / 2 + 10,
          width: W,
          height: 24,
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 72%)',
          filter: 'blur(10px)',
          transform: 'scaleX(0.85)',
        }}
      />

      <motion.div
        layoutId={layoutId}
        style={{
          position: 'absolute',
          top: 10,
          left: D / 2 + 10,
          width: W,
          height: H,
          transformStyle: 'preserve-3d',
          rotateY: rotY,
          rotateX: rotX,
          cursor: onClick ? 'pointer' : 'default',
        }}
        whileHover={interactive ? { scale: 1.03 } : undefined}
        transition={{ type: 'spring', stiffness: 120, damping: 14 }}
      >
        <div
          style={{
            position: 'absolute',
            width: W,
            height: H,
            overflow: 'hidden',
            borderRadius: '1px 3px 3px 1px',
            transform: `translateZ(${D}px)`,
            boxShadow: rimLight
              ? 'inset -2px 0 6px rgba(0,0,0,0.25), inset 0 0 1px 1px rgba(255,255,255,0.25), 0 18px 50px rgba(0,0,0,0.55)'
              : 'inset -2px 0 6px rgba(0,0,0,0.2)',
          }}
        >
          {cover ? (
            <img
              src={cover}
              alt={title}
              draggable={false}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
              onError={e => {
                const img = e.currentTarget;
                const p = img.parentElement!;
                img.style.display = 'none';
                p.style.background = dominantColor;
                p.style.display = 'flex';
                p.style.alignItems = 'center';
                p.style.justifyContent = 'center';
                p.style.padding = '16px';
                const s = document.createElement('span');
                s.textContent = title;
                s.style.cssText = `color:rgba(255,255,255,0.85);font-size:${fontSize}px;text-align:center;font-family:Fraunces,Georgia,serif;line-height:1.4`;
                p.appendChild(s);
              }}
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
        </div>

        <div
          style={{
            position: 'absolute',
            width: W,
            height: H,
            background: backColor,
            borderRadius: '3px 1px 1px 3px',
            transform: 'rotateY(180deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            style={{
              color: 'rgba(255,255,255,0.2)',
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
            position: 'absolute',
            width: D,
            height: H,
            left: -D,
            top: 0,
            background: spineColor,
            transformOrigin: 'right center',
            transform: 'rotateY(-90deg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <span
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'rotate(180deg)',
              fontSize: fontSize,
              fontFamily: 'Fraunces, Georgia, serif',
              color: 'rgba(255,252,240,0.88)',
              maxHeight: H - 16,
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
            position: 'absolute',
            width: D,
            height: H,
            left: W,
            top: 0,
            background: PAGE_GRADIENT,
            transformOrigin: 'left center',
            transform: 'rotateY(90deg)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            width: W,
            height: D,
            left: 0,
            top: -D,
            background: PAGE_GRADIENT_H,
            transformOrigin: 'bottom center',
            transform: 'rotateX(-90deg)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            width: W,
            height: D,
            left: 0,
            top: H,
            background: 'rgba(245,240,228,0.9)',
            transformOrigin: 'top center',
            transform: 'rotateX(90deg)',
          }}
        />
      </motion.div>
    </div>
  );
}
