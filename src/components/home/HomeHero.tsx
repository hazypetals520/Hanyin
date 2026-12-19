import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = heroRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const letters = el.querySelectorAll<HTMLElement>('[data-hero-letter]');
      gsap.set(letters, { yPercent: 105, opacity: 0 });

      gsap.to(letters, {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        ease: 'power4.out',
        stagger: 0.055,
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const wordmarkLetters = ['H', 'A', 'N', 'I', 'N'];

  return (
    <section
      id="home"
      ref={heroRef}
      className="flex min-h-[62svh] items-center pt-24 pb-10 md:min-h-[70svh] md:pt-28 md:pb-14"
    >
      <div className="editorial-container w-full">
        <h1
          id="hero-title"
          tabIndex={-1}
          aria-label="HANIN"
          className="font-display flex w-full items-baseline justify-between font-bold tracking-[-0.055em] text-[var(--color-deep-blue)] select-none"
          style={{
            fontSize: 'clamp(4.5rem, 21vw, 17rem)',
            lineHeight: 0.84,
          }}
        >
          {wordmarkLetters.map((letter, idx) => (
            <span
              key={`${letter}-${idx}`}
              aria-hidden="true"
              className="inline-block overflow-hidden pb-[0.06em]"
            >
              <span data-hero-letter className="inline-block will-change-transform">
                {letter}
              </span>
            </span>
          ))}
        </h1>
      </div>
    </section>
  );
}
