import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { FormalEducationItem } from '../../types/education';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export function EducationTimeline({ items }: { items: FormalEducationItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const line = el.querySelector<HTMLElement>('[data-timeline-line]');
      const entries = el.querySelectorAll<HTMLElement>('[data-timeline-entry]');

      if (line) {
        gsap.fromTo(
          line,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 78%',
              end: 'bottom 80%',
              scrub: 0.4,
            },
          },
        );
      }

      entries.forEach((entry) => {
        gsap.fromTo(
          entry,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: entry,
              start: 'top 92%',
              once: true,
            },
          },
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [items, reducedMotion]);

  return (
    <div ref={containerRef} className="relative pl-8 md:pl-14">
      {/* Background guide track */}
      <div
        aria-hidden="true"
        className="absolute top-3 bottom-3 left-2.5 w-0.5 bg-[var(--color-hairline-strong)] md:left-4"
      />
      {/* Animated Deep Blue progression line */}
      <div
        aria-hidden="true"
        data-timeline-line
        className="absolute top-3 bottom-3 left-2.5 w-0.5 origin-top bg-[var(--color-deep-blue)] md:left-4"
      />

      <ol className="space-y-6 md:space-y-8">
        {items.map((item, idx) => {
          const isOngoing = item.status === 'Ongoing';
          return (
            <li
              key={item.id}
              data-timeline-entry
              className="relative rounded-[var(--card-radius)] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] p-5 transition-colors duration-200 hover:border-[var(--color-deep-blue)] md:p-6"
            >
              {/* Timeline marker */}
              <span
                aria-hidden="true"
                className={`absolute top-6 -left-[29px] flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--color-deep-blue)] md:-left-[49px] md:h-6 md:w-6 ${
                  isOngoing
                    ? 'bg-[var(--color-lime-cream)]'
                    : 'bg-[var(--color-sky-blue)]'
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-[var(--color-deep-blue)]" />
              </span>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-3">
                  <span className="font-display text-xs font-bold tracking-[0.14em] text-[var(--color-deep-blue)] uppercase md:text-sm">
                    {item.startYear} — {item.endYear}
                  </span>
                </div>

                <span
                  className={`rounded-full px-3 py-1 font-sans text-[11px] font-bold tracking-[0.14em] uppercase ${
                    isOngoing
                      ? 'border border-[var(--color-deep-blue)] bg-[var(--color-lime-cream)] text-[var(--color-deep-blue)]'
                      : 'bg-[var(--color-warm-surface)] text-[var(--color-deep-blue)]/80'
                  }`}
                >
                  Step 0{idx + 1} · {item.status}
                </span>
              </div>

              <h3 className="font-display mt-3 text-xl leading-[1.2] font-bold tracking-[-0.02em] text-[var(--color-deep-blue)] md:text-2xl">
                {item.institution}
              </h3>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
