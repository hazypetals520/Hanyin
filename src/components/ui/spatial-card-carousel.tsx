'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';

function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(' ');
}

export interface SpatialCardItem {
  id: string;
  title: string;
  subtitle?: string;
  image?: string;
  imageAlt?: string;
  imageBg?: string;
  imageFit?: 'cover' | 'contain';
  renderContent?: () => React.ReactNode;
}

export type SpatialCarouselTheme = 'auto' | 'light' | 'dark';

export interface SpatialCardCarouselProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items: SpatialCardItem[];
  decorativeCards?: React.ReactNode[];
  theme?: SpatialCarouselTheme;
  autoPlay?: boolean;
  interval?: number;
  pauseOnHover?: boolean;
  initialIndex?: number;
  activeIndex?: number;
  onActiveChange?: (index: number, item: SpatialCardItem) => void;
  ariaLabel?: string;
}

interface OrbitalSlot {
  xPct: number;
  yPct: number;
  zPx: number;
  scale: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  opacity: number;
  zIndex: number;
  blur: number;
}

// Primary interactive slots (0 = focal center, 1..2 = adjacent clickable awards)
const ACTIVE_SLOTS: OrbitalSlot[] = [
  {
    xPct: 0,
    yPct: 0,
    zPx: 0,
    scale: 1,
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    opacity: 1,
    zIndex: 40,
    blur: 0,
  },
  {
    xPct: -72,
    yPct: -34,
    zPx: -85,
    scale: 0.44,
    rotateX: 7,
    rotateY: 16,
    rotateZ: -4,
    opacity: 0.94,
    zIndex: 28,
    blur: 0,
  },
  {
    xPct: 74,
    yPct: 36,
    zPx: -80,
    scale: 0.44,
    rotateX: -6,
    rotateY: -15,
    rotateZ: 4,
    opacity: 0.94,
    zIndex: 28,
    blur: 0,
  },
];

// Decorative satellite slots framing the 3 interactive awards
const DECORATIVE_SLOTS: OrbitalSlot[] = [
  {
    xPct: -76,
    yPct: 44,
    zPx: -135,
    scale: 0.36,
    rotateX: -7,
    rotateY: 14,
    rotateZ: 5,
    opacity: 0.88,
    zIndex: 18,
    blur: 0.25,
  },
  {
    xPct: 80,
    yPct: -38,
    zPx: -150,
    scale: 0.34,
    rotateX: 8,
    rotateY: -14,
    rotateZ: -4,
    opacity: 0.86,
    zIndex: 16,
    blur: 0.3,
  },
  {
    xPct: -14,
    yPct: -54,
    zPx: -210,
    scale: 0.28,
    rotateX: 11,
    rotateY: 6,
    rotateZ: -2,
    opacity: 0.72,
    zIndex: 10,
    blur: 0.65,
  },
  {
    xPct: 14,
    yPct: 54,
    zPx: -215,
    scale: 0.28,
    rotateX: -10,
    rotateY: -7,
    rotateZ: 3,
    opacity: 0.72,
    zIndex: 12,
    blur: 0.65,
  },
  {
    xPct: 98,
    yPct: 4,
    zPx: -245,
    scale: 0.26,
    rotateX: 4,
    rotateY: -19,
    rotateZ: 6,
    opacity: 0.66,
    zIndex: 8,
    blur: 0.85,
  },
  {
    xPct: -98,
    yPct: 4,
    zPx: -245,
    scale: 0.26,
    rotateX: -5,
    rotateY: 19,
    rotateZ: -6,
    opacity: 0.66,
    zIndex: 8,
    blur: 0.85,
  },
];

function getDefaultDecorativeCards(): React.ReactNode[] {
  return [
    // Decorative 1: Lime Cream Dot Cluster
    <div
      key="dec-dots"
      className="flex h-full w-full items-center justify-center bg-[var(--color-lime-cream)] p-6"
    >
      <svg viewBox="0 0 240 240" className="h-3/4 w-3/4" aria-hidden="true">
        <circle cx="88" cy="74" r="14" fill="#0e2375" />
        <circle cx="156" cy="86" r="24" fill="#0e2375" />
        <circle cx="52" cy="116" r="9" fill="#0e2375" />
        <circle cx="102" cy="126" r="14" fill="#0e2375" />
        <circle cx="144" cy="144" r="14" fill="#0e2375" />
        <circle cx="64" cy="166" r="15" fill="#0e2375" />
        <circle cx="114" cy="176" r="9" fill="#0e2375" />
        <circle cx="186" cy="136" r="8" fill="#0e2375" />
      </svg>
    </div>,
    // Decorative 2: Deep Blue Emblem
    <div
      key="dec-emblem"
      className="flex h-full w-full items-center justify-center bg-[var(--color-deep-blue)] p-6"
    >
      <svg viewBox="0 0 240 300" className="h-3/4 w-3/4" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, idx) => {
          const angle = (idx / 12) * Math.PI * 2;
          const cx = 120 + Math.cos(angle) * 44;
          const cy = 110 + Math.sin(angle) * 44;
          return <circle key={idx} cx={cx} cy={cy} r="6" fill="#f7f5ee" />;
        })}
        {[168, 190, 212, 234].map((y) => (
          <circle key={y} cx="120" cy={y} r="5.5" fill="#e6f49b" />
        ))}
        {[86, 154].map((x) => (
          <circle key={x} cx={x} cy="212" r="5.5" fill="#70c8ff" />
        ))}
      </svg>
    </div>,
    // Decorative 3: Sky Blue Halftone Orbit
    <div
      key="dec-orbit"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[var(--color-sky-blue)] p-5"
    >
      <svg viewBox="0 0 240 240" className="h-44 w-44 opacity-80" aria-hidden="true">
        <circle
          cx="120"
          cy="120"
          r="92"
          fill="none"
          stroke="#0e2375"
          strokeWidth="2.5"
          strokeDasharray="4 8"
        />
        <circle
          cx="120"
          cy="120"
          r="64"
          fill="none"
          stroke="#0e2375"
          strokeWidth="3"
          strokeDasharray="2 7"
        />
        <ellipse
          cx="120"
          cy="120"
          rx="36"
          ry="90"
          fill="none"
          stroke="#0e2375"
          strokeWidth="2.5"
        />
        <circle cx="120" cy="120" r="10" fill="#e6f49b" stroke="#0e2375" strokeWidth="2.5" />
      </svg>
    </div>,
    // Decorative 4: Lavender Diamond Lattice
    <div
      key="dec-diamond"
      className="flex h-full w-full items-center justify-center bg-[var(--color-lavender)] p-6"
    >
      <svg viewBox="0 0 200 200" className="h-3/4 w-3/4" aria-hidden="true">
        {[-2, -1, 0, 1, 2].map((row) =>
          [-2, -1, 0, 1, 2]
            .filter((col) => Math.abs(row) + Math.abs(col) <= 2)
            .map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={100 + col * 24}
                cy={100 + row * 24}
                r={Math.abs(row) + Math.abs(col) === 0 ? 7 : 4.5}
                fill="#0e2375"
                opacity={Math.abs(row) + Math.abs(col) === 2 ? 0.5 : 1}
              />
            )),
        )}
      </svg>
    </div>,
    // Decorative 5: Mint Minimal Grid
    <div
      key="dec-mint"
      className="flex h-full w-full flex-col justify-between bg-[var(--color-mint)] p-5"
    >
      <div className="flex gap-1.5">
        <span className="h-3 w-3 rounded-full bg-[var(--color-deep-blue)]" />
        <span className="h-3 w-3 rounded-full bg-[var(--color-warm-white)]" />
      </div>
      <div className="space-y-2.5">
        <div className="h-3 w-3/4 rounded-full bg-[var(--color-deep-blue)]/80" />
        <div className="h-3 w-1/2 rounded-full bg-[var(--color-deep-blue)]/45" />
        <div className="h-8 w-full rounded-xl bg-[var(--color-warm-white)]/80" />
      </div>
    </div>,
    // Decorative 6: Warm Surface Editorial Card
    <div
      key="dec-warm"
      className="flex h-full w-full items-center justify-center bg-[var(--color-warm-surface)] p-5"
    >
      <svg viewBox="0 0 180 220" className="h-3/4 w-3/4" aria-hidden="true">
        <rect x="20" y="24" width="140" height="100" rx="18" fill="#0e2375" />
        <circle cx="90" cy="74" r="24" fill="#e6f49b" />
        <rect x="20" y="142" width="100" height="16" rx="8" fill="#70c8ff" />
        <rect x="20" y="170" width="140" height="14" rx="7" fill="#0e2375" opacity="0.2" />
      </svg>
    </div>,
  ];
}

const ORBITAL_SPRING = {
  type: 'spring' as const,
  stiffness: 120,
  damping: 24,
  mass: 1,
};

export const SpatialCardCarousel = React.forwardRef<
  HTMLDivElement,
  SpatialCardCarouselProps
>(
  (
    {
      items,
      decorativeCards,
      theme = 'light',
      autoPlay = true,
      interval = 3600,
      pauseOnHover = true,
      initialIndex = 0,
      activeIndex: controlledIndex,
      onActiveChange,
      ariaLabel = 'Awards 3D spatial showcase',
      className,
      ...rest
    },
    ref,
  ) => {
    const shouldReduceMotion = useReducedMotion();
    const total = items.length;
    const safeInitial = total > 0 ? ((initialIndex % total) + total) % total : 0;

    const [uncontrolledIndex, setUncontrolledIndex] = useState<number>(safeInitial);
    const activeIndex =
      controlledIndex !== undefined
        ? ((controlledIndex % total) + total) % total
        : uncontrolledIndex;

    const [isHovered, setIsHovered] = useState(false);
    const [interactionTick, setInteractionTick] = useState(0);

    const stageRef = useRef<HTMLDivElement | null>(null);
    const wheelAccumulatorRef = useRef(0);
    const wheelLockRef = useRef(0);
    const dragStartRef = useRef<{ x: number; y: number } | null>(null);
    const didDragRef = useRef(false);

    const ornaments = useMemo(
      () => decorativeCards ?? getDefaultDecorativeCards(),
      [decorativeCards],
    );

    const rawPointerX = useMotionValue(0);
    const rawPointerY = useMotionValue(0);
    const smoothTiltY = useSpring(rawPointerX, { stiffness: 120, damping: 24 });
    const smoothTiltX = useSpring(rawPointerY, { stiffness: 120, damping: 24 });
    const stageRotateY = useTransform(smoothTiltY, [-0.5, 0.5], [-6, 6]);
    const stageRotateX = useTransform(smoothTiltX, [-0.5, 0.5], [5, -5]);

    const updateIndex = useCallback(
      (nextIdx: number) => {
        if (total <= 0) return;
        const normalized = ((nextIdx % total) + total) % total;
        if (controlledIndex === undefined) {
          setUncontrolledIndex(normalized);
        }
        onActiveChange?.(normalized, items[normalized]);
        setInteractionTick((t) => t + 1);
      },
      [controlledIndex, items, onActiveChange, total],
    );

    const stepBy = useCallback(
      (delta: number) => {
        updateIndex(activeIndex + delta);
      },
      [activeIndex, updateIndex],
    );

    useEffect(() => {
      if (!autoPlay || total <= 1) return;
      if (pauseOnHover && isHovered) return;

      const clampedInterval = Math.max(1200, interval);
      const timer = window.setInterval(() => {
        updateIndex(activeIndex + 1);
      }, clampedInterval);

      return () => window.clearInterval(timer);
    }, [activeIndex, autoPlay, interval, isHovered, interactionTick, pauseOnHover, total, updateIndex]);

    useEffect(() => {
      const el = stageRef.current;
      if (!el || total <= 1) return;

      const onWheel = (e: WheelEvent) => {
        const dominantDelta =
          Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (Math.abs(dominantDelta) < 2) return;

        e.preventDefault();
        const now = performance.now();
        if (now - wheelLockRef.current < 260) return;

        wheelAccumulatorRef.current += dominantDelta;
        if (Math.abs(wheelAccumulatorRef.current) >= 38) {
          const direction = wheelAccumulatorRef.current > 0 ? 1 : -1;
          wheelAccumulatorRef.current = 0;
          wheelLockRef.current = now;
          stepBy(direction);
        }
      };

      el.addEventListener('wheel', onWheel, { passive: false });
      return () => el.removeEventListener('wheel', onWheel);
    }, [stepBy, total]);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      dragStartRef.current = { x: e.clientX, y: e.clientY };
      didDragRef.current = false;
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (dragStartRef.current) {
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        if (Math.hypot(dx, dy) > 8) {
          didDragRef.current = true;
        }
      }

      if (shouldReduceMotion || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      rawPointerX.set((e.clientX - rect.left) / rect.width - 0.5);
      rawPointerY.set((e.clientY - rect.top) / rect.height - 0.5);
    };

    const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!dragStartRef.current) return;
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      dragStartRef.current = null;

      const primaryDelta = Math.abs(dx) >= Math.abs(dy) ? dx : dy;
      if (Math.abs(primaryDelta) >= 36) {
        stepBy(primaryDelta < 0 ? 1 : -1);
      }
    };

    const handlePointerCancel = () => {
      dragStartRef.current = null;
      didDragRef.current = false;
    };

    const handlePointerLeave = () => {
      setIsHovered(false);
      dragStartRef.current = null;
      rawPointerX.set(0);
      rawPointerY.set(0);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        stepBy(1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        stepBy(-1);
      }
    };

    const cardBorderClass =
      theme === 'dark'
        ? 'border-white/15 shadow-[0_22px_54px_-14px_rgba(0,0,0,0.6)]'
        : 'border-[var(--color-deep-blue)]/18 shadow-[0_20px_48px_-14px_rgba(14,35,117,0.18)]';

    const activeItem = items[activeIndex];

    return (
      <div
        ref={(node) => {
          stageRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPointerEnter={() => setIsHovered(true)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerLeave}
        className={cn(
          'relative flex h-[430px] w-full cursor-grab touch-pan-y items-center justify-center overflow-hidden bg-transparent select-none focus:outline-none active:cursor-grabbing sm:h-[490px] md:h-[520px]',
          className,
        )}
        style={{ perspective: '1400px' }}
        {...rest}
      >
        {activeItem ? (
          <div className="sr-only" aria-live="polite">
            {`Showing ${activeItem.title} (${activeIndex + 1} of ${total})`}
          </div>
        ) : null}

        <motion.div
          className="relative flex h-full w-full items-center justify-center"
          style={{
            transformStyle: 'preserve-3d',
            rotateX: shouldReduceMotion ? 0 : stageRotateX,
            rotateY: shouldReduceMotion ? 0 : stageRotateY,
          }}
        >
          {/* Decorative non-interactive satellite cards */}
          {ornaments.map((content, dIdx) => {
            const slot = DECORATIVE_SLOTS[dIdx % DECORATIVE_SLOTS.length];
            return (
              <motion.div
                key={`decorative-${dIdx}`}
                aria-hidden="true"
                initial={false}
                animate={
                  shouldReduceMotion
                    ? {
                        x: `${slot.xPct}%`,
                        y: `${slot.yPct}%`,
                        scale: slot.scale,
                        opacity: slot.opacity * 0.8,
                      }
                    : {
                        x: `${slot.xPct}%`,
                        y: `${slot.yPct}%`,
                        z: slot.zPx,
                        scale: slot.scale,
                        rotateX: slot.rotateX,
                        rotateY: slot.rotateY,
                        rotateZ: slot.rotateZ,
                        opacity: slot.opacity,
                      }
                }
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  zIndex: slot.zIndex,
                  filter:
                    !shouldReduceMotion && slot.blur > 0
                      ? `blur(${slot.blur}px)`
                      : undefined,
                  transformStyle: 'preserve-3d',
                }}
                className={cn(
                  'pointer-events-none absolute aspect-[4/5] w-[195px] overflow-hidden rounded-[16px] border sm:w-[235px] md:w-[260px]',
                  cardBorderClass,
                )}
              >
                <motion.div
                  className="h-full w-full"
                  animate={
                    shouldReduceMotion
                      ? { y: 0 }
                      : { y: [0, dIdx % 2 === 0 ? -6 : 6, 0] }
                  }
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.2 }
                      : {
                          duration: 5 + (dIdx % 3) * 0.85,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                >
                  {content}
                </motion.div>
              </motion.div>
            );
          })}

          {/* The 3 interactive, accessible Award cards */}
          {items.map((item, idx) => {
            const offset = (idx - activeIndex + total) % total;
            const isHero = offset === 0;
            const slot = ACTIVE_SLOTS[offset % ACTIVE_SLOTS.length];

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => {
                  if (didDragRef.current) return;
                  if (isHero) {
                    stepBy(1);
                  } else {
                    updateIndex(idx);
                  }
                }}
                aria-label={
                  isHero
                    ? `${item.title} (active, click to show next award)`
                    : `Focus ${item.title}`
                }
                aria-current={isHero ? 'true' : undefined}
                initial={false}
                animate={
                  shouldReduceMotion
                    ? {
                        x: `${slot.xPct}%`,
                        y: `${slot.yPct}%`,
                        scale: slot.scale,
                        opacity: isHero ? 1 : slot.opacity * 0.9,
                      }
                    : {
                        x: `${slot.xPct}%`,
                        y: `${slot.yPct}%`,
                        z: slot.zPx,
                        scale: slot.scale,
                        rotateX: slot.rotateX,
                        rotateY: slot.rotateY,
                        rotateZ: slot.rotateZ,
                        opacity: slot.opacity,
                      }
                }
                transition={
                  shouldReduceMotion
                    ? { duration: 0.25 }
                    : {
                        x: ORBITAL_SPRING,
                        y: ORBITAL_SPRING,
                        z: ORBITAL_SPRING,
                        scale: ORBITAL_SPRING,
                        rotateX: ORBITAL_SPRING,
                        rotateY: ORBITAL_SPRING,
                        rotateZ: ORBITAL_SPRING,
                        opacity: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                      }
                }
                whileHover={
                  !isHero && !shouldReduceMotion
                    ? {
                        scale: slot.scale * 1.1,
                        opacity: 1,
                        transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] },
                      }
                    : undefined
                }
                style={{
                  zIndex: slot.zIndex,
                  transformStyle: 'preserve-3d',
                  willChange: 'transform, opacity',
                  backgroundColor: item.imageBg ?? 'var(--color-warm-surface)',
                }}
                className={cn(
                  'group absolute aspect-[4/5] w-[210px] cursor-pointer overflow-hidden rounded-[18px] border-2 text-left transition-shadow duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-deep-blue)] focus-visible:ring-offset-2 sm:w-[255px] md:w-[285px]',
                  isHero
                    ? 'border-[var(--color-deep-blue)] shadow-[0_26px_64px_-16px_rgba(14,35,117,0.28)]'
                    : 'border-[var(--color-deep-blue)]/35 shadow-[0_18px_40px_-14px_rgba(14,35,117,0.2)]',
                )}
              >
                <motion.div
                  className="h-full w-full"
                  animate={
                    shouldReduceMotion || isHero
                      ? { y: 0 }
                      : { y: [0, idx % 2 === 0 ? -5 : 5, 0] }
                  }
                  transition={
                    shouldReduceMotion || isHero
                      ? { duration: 0.3, ease: 'easeOut' }
                      : {
                          duration: 4.8 + (idx % 3) * 0.7,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                >
                  {item.renderContent ? (
                    item.renderContent()
                  ) : item.image ? (
                    <div className="flex h-full w-full items-center justify-center p-2.5">
                      <img
                        src={item.image}
                        alt={item.imageAlt ?? item.title}
                        draggable={false}
                        className={cn(
                          'h-full w-full rounded-[12px]',
                          item.imageFit === 'cover' ? 'object-cover' : 'object-contain',
                        )}
                      />
                    </div>
                  ) : (
                    <div className="flex h-full w-full flex-col justify-end p-5 text-[var(--color-deep-blue)]">
                      <span className="font-display text-sm font-bold">{item.title}</span>
                      {item.subtitle ? (
                        <span className="mt-1 font-sans text-xs text-[var(--color-ink)]/70">
                          {item.subtitle}
                        </span>
                      ) : null}
                    </div>
                  )}
                </motion.div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    );
  },
);

SpatialCardCarousel.displayName = 'SpatialCardCarousel';

export default SpatialCardCarousel;
