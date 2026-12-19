'use client';

import {
  type CSSProperties,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  },
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === 'object' && 'current' in scope
        ? scope.current
        : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === 'function' ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export interface TimelineEntry {
  id: string;
  period: string;
  title: string;
  lane?: 'top' | 'bottom';
}

type SplitTextInstance = InstanceType<typeof SplitText>;

export interface TimelineProps {
  items: TimelineEntry[];
  title?: string;
  periodLabel?: string;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  /** Reveal animation duration, in seconds. */
  duration?: number;
  /** Fallback reveal duration when `duration` is omitted, in seconds. */
  scrollDuration?: number;
}

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener('change', callback);
  return () => mediaQueryList.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
}

export function Timeline({
  items,
  title = 'Formal Education',
  periodLabel = '2015 — PRESENT',
  textColor = 'var(--color-warm-white, #f7f5ee)',
  mutedTextColor = 'rgba(247, 245, 238, 0.78)',
  activeColor = 'var(--color-lime-cream, #e6f49b)',
  backgroundColor = 'var(--color-deep-blue, #0e2375)',
  imageUrl,
  imageAlt = 'School campus',
  duration,
  scrollDuration = 1.2,
}: TimelineProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();
  const animationDuration = duration ?? scrollDuration;
  const normalizedDuration = Math.max(0.2, animationDuration);

  const sectionStyle: CSSProperties = {
    color: textColor,
    backgroundColor,
  };
  const activeStyle: CSSProperties = {
    backgroundColor: activeColor,
  };
  const mutedTextStyle: CSSProperties = {
    color: mutedTextColor,
  };

  const normalizedItems = items.map((item, idx) => ({
    ...item,
    lane: item.lane ?? (idx % 2 === 0 ? ('top' as const) : ('bottom' as const)),
  }));

  const topItems = normalizedItems.filter((item) => item.lane === 'top');
  const bottomItems = normalizedItems.filter((item) => item.lane === 'bottom');

  useGSAP(
    () => {
      const section = sectionRef.current;
      const slider = wholeSliderRef.current;
      if (!section || !slider) return;

      const isCompact = window.innerWidth < 1024;
      const lineWidth = '100%';
      const lineStart = isCompact ? 'top 30%' : 'top 25%';
      const slideEnd = 'bottom bottom';
      const lineEnd = '95% bottom';

      const getScrollDistance = () => {
        const viewport = slider.parentElement;
        if (!viewport) return 0;
        return -Math.max(0, slider.scrollWidth - viewport.clientWidth);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: slideEnd,
          scrub: true,
          invalidateOnRefresh: true,
        },
        defaults: {
          ease: 'none',
        },
      });

      tl.fromTo(
        slider,
        { x: 0 },
        { x: getScrollDistance },
      );

      if (reducedMotion) {
        gsap.set('.journey-line', { width: lineWidth });
        return;
      }

      gsap.to('.journey-line', {
        width: lineWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: lineStart,
          end: lineEnd,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    },
    { dependencies: [reducedMotion, items.length], scope: sectionRef },
  );

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section || normalizedItems.length === 0) return;

      if (reducedMotion) {
        normalizedItems.forEach((item) => {
          gsap.set(`.jl-${item.id}`, { scaleY: 1 });
          gsap.set(`.jd-${item.id}`, { scale: 1 });
          gsap.set(`.title-${item.id}`, { opacity: 1, clearProps: 'transform' });
          gsap.set(`.description-${item.id}`, {
            opacity: 1,
            clearProps: 'transform',
          });
        });
        return;
      }

      normalizedItems.forEach((item) => {
        gsap.set(`.jl-${item.id}`, {
          scaleY: 0,
          transformOrigin: item.lane === 'top' ? 'bottom bottom' : 'top top',
        });
        gsap.set(`.jd-${item.id}`, { scale: 0 });
        gsap.set(`.title-${item.id}`, { opacity: 1 });
        gsap.set(`.description-${item.id}`, { opacity: 1 });
      });

      const titleSplits: Partial<Record<string, SplitTextInstance>> = {};
      const descriptionSplits: Partial<Record<string, SplitTextInstance>> = {};

      normalizedItems.forEach((item) => {
        titleSplits[item.id] = new SplitText(`.title-${item.id}`, {
          type: 'chars, words, lines',
          mask: 'lines',
        });

        descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, {
          type: 'chars, words, lines',
          mask: 'lines',
        });
      });

      const total = normalizedItems.length;

      normalizedItems.forEach((item, index) => {
        const ratio = total > 1 ? index / (total - 1) : 0;
        const startPos = Math.round(6 + ratio * 52);
        const endPos = startPos + 20;

        const lineSelector = `.jl-${item.id}`;
        const dotSelector = `.jd-${item.id}`;
        const titleLines = titleSplits[item.id]?.lines || [];
        const descriptionLines = descriptionSplits[item.id]?.lines || [];

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: `${startPos}% 35%`,
            end: `${endPos}% 55%`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        timeline
          .to(lineSelector, {
            scaleY: 1,
            duration: normalizedDuration * 0.4,
          })
          .to(
            dotSelector,
            {
              scale: 1,
              duration: normalizedDuration * 0.4,
            },
            '<',
          )
          .fromTo(
            titleLines,
            { y: 100 },
            {
              y: 0,
              delay: -0.65 * normalizedDuration,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: 'power2.out',
            },
          )
          .fromTo(
            descriptionLines,
            { y: 100 },
            {
              y: 0,
              duration: normalizedDuration,
              stagger: 0.02,
              ease: 'power2.out',
            },
            '<',
          );
      });

      const handleResize = () => {
        ScrollTrigger.refresh();
      };

      window.addEventListener('resize', handleResize);
      ScrollTrigger.refresh();

      return () => {
        Object.values(titleSplits).forEach((split) => split?.revert?.());
        Object.values(descriptionSplits).forEach((split) => split?.revert?.());
        window.removeEventListener('resize', handleResize);
      };
    },
    { dependencies: [normalizedDuration, reducedMotion, items.length], scope: sectionRef },
  );

  return (
    <div
      ref={sectionRef}
      className="relative h-[180vw] min-h-[180vh] w-full max-[1023px]:h-[260vh] max-[1023px]:min-h-[220vh]"
      style={sectionStyle}
    >
      <div className="sticky top-0 flex h-screen w-full items-center overflow-hidden">
        <div
          ref={wholeSliderRef}
          className="flex h-[29vw] w-max items-center gap-[4vw] pr-[12vw] pl-[5vw] max-[1023px]:h-[62vh] max-[1023px]:gap-[8vw] max-[1023px]:pr-[18vw] max-[1023px]:pl-[6vw]"
        >
          {imageUrl ? (
            <div className="h-full w-[32vw] shrink-0 overflow-hidden rounded-[18px] max-[1023px]:h-[50vw] max-[1023px]:w-[72vw] max-[1023px]:max-h-[400px] max-[1023px]:max-w-[520px] max-[1023px]:rounded-[18px]">
              <img
                src={imageUrl}
                alt={imageAlt}
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}

          <div className="relative flex h-full w-max flex-col">
            {/* Horizontal connecting line + endpoints */}
            <div className="absolute top-1/2 left-0 flex h-fit w-full -translate-y-1/2 items-center">
              <div
                className="h-[0.75vw] w-[0.75vw] shrink-0 rounded-full max-[1023px]:h-2.5 max-[1023px]:w-2.5"
                style={activeStyle}
              />
              <div
                className="journey-line h-px w-[0%] rounded-full"
                style={activeStyle}
              />
              <div
                className="h-[0.75vw] w-[0.75vw] shrink-0 rounded-full max-[1023px]:h-2.5 max-[1023px]:w-2.5"
                style={activeStyle}
              />
            </div>

            {/* Top Lane */}
            <div className="flex h-1/2 w-max items-center justify-start gap-[2vw] max-[1023px]:gap-6">
              <div className="h-full w-[22vw] shrink-0 pt-[1.5vw] max-[1023px]:h-fit max-[1023px]:w-[220px] max-[1023px]:pt-4">
                <h3 className="font-display w-[80%] text-[2.4vw] leading-[0.98] font-bold tracking-[-0.03em] max-[1023px]:text-3xl">
                  {title}
                </h3>
              </div>

              <div className="flex h-full gap-x-[20vw] max-[1023px]:gap-x-48">
                {topItems.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[27vw] shrink-0 px-[2.4vw] max-[1023px]:flex max-[1023px]:w-[260px] max-[1023px]:flex-col max-[1023px]:px-6"
                  >
                    <div className="absolute top-0 bottom-0 left-0 h-full w-full">
                      <div
                        className={`relative aspect-square size-[0.95vw] -translate-x-1/2 rounded-full max-[1023px]:size-3 jd-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`h-[94%] w-px origin-bottom rounded-full jl-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    <div className="mt-[-0.5vw] space-y-[0.75vw] max-[1023px]:mt-0 max-[1023px]:space-y-2">
                      <h4
                        className={`font-display text-[2vw] leading-none font-bold tracking-[-0.02em] max-[1023px]:text-2xl title-${item.id}`}
                      >
                        {item.period}
                      </h4>
                      <p
                        className={`w-[95%] font-sans text-[1.25vw] leading-[1.3] font-medium max-[1023px]:text-base description-${item.id}`}
                        style={mutedTextStyle}
                      >
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Lane */}
            <div className="flex h-1/2 w-max items-center justify-start gap-[2vw] max-[1023px]:gap-6">
              <div className="h-full w-[22vw] shrink-0 pt-[1.5vw] max-[1023px]:w-[220px] max-[1023px]:pt-4">
                <p
                  className="font-display text-[1.35vw] leading-none font-semibold tracking-[0.08em] uppercase max-[1023px]:text-sm"
                  style={mutedTextStyle}
                >
                  {periodLabel}
                </p>
              </div>

              <div className="ml-[22vw] flex h-full gap-x-[20vw] max-[1023px]:ml-36 max-[1023px]:gap-x-48">
                {bottomItems.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[28vw] shrink-0 px-[2.4vw] max-[1023px]:w-[270px] max-[1023px]:px-6"
                  >
                    <div className="absolute bottom-[-1%] left-0 h-full w-full">
                      <div
                        className={`h-[94%] w-px origin-top rounded-full max-[1023px]:h-full jl-${item.id}`}
                        style={activeStyle}
                      />
                      <div
                        className={`relative aspect-square size-[0.95vw] w-auto -translate-x-1/2 rounded-full max-[1023px]:size-3 jd-${item.id}`}
                        style={activeStyle}
                      />
                    </div>

                    <div className="flex h-full w-full flex-col justify-end space-y-[0.75vw] max-[1023px]:space-y-2">
                      <h4
                        className={`font-display text-[2vw] leading-none font-bold tracking-[-0.02em] max-[1023px]:text-2xl title-${item.id}`}
                      >
                        {item.period}
                      </h4>
                      <p
                        className={`w-[95%] font-sans text-[1.25vw] leading-[1.3] font-medium max-[1023px]:text-base description-${item.id}`}
                        style={mutedTextStyle}
                      >
                        {item.title}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Timeline;
