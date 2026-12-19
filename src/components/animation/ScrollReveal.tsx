import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
  staggerChildren?: boolean;
}

/**
 * GSAP ScrollTrigger wrapper for progressive section and supporting-text reveals.
 * Replays smoothly on scroll so elements animate whenever scrolled into view.
 */
export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  immediate = false,
  staggerChildren = false,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      const targets = staggerChildren
        ? el.querySelectorAll<HTMLElement>('[data-stagger-item]')
        : [el];

      if (!targets.length) return;

      gsap.set(targets, { y, opacity: 0 });

      const vars: gsap.TweenVars = {
        y: 0,
        opacity: 1,
        duration: 0.68,
        ease: 'power3.out',
        delay,
        stagger: staggerChildren ? 0.08 : 0,
      };

      if (!immediate) {
        vars.scrollTrigger = {
          trigger: el,
          start: 'top 90%',
          end: 'bottom 10%',
          toggleActions: 'play none none reset',
        };
      }

      gsap.to(targets, vars);
    }, ref);

    return () => ctx.revert();
  }, [delay, y, immediate, staggerChildren, reducedMotion]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
