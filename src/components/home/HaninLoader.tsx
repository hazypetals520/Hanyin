import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(SplitText);

interface HaninLoaderProps {
  onComplete: () => void;
}

export function HaninLoader({ onComplete }: HaninLoaderProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      onComplete();
      return;
    }

    const overlay = overlayRef.current;
    const word = wordRef.current;
    if (!overlay || !word) {
      onComplete();
      return;
    }

    let split: SplitText | null = null;
    const ctx = gsap.context(() => {
      split = SplitText.create(word, {
        type: 'chars',
        mask: 'chars',
      });

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      tl.from(split.chars, {
        yPercent: 115,
        opacity: 0,
        duration: 0.72,
        ease: 'power4.out',
        stagger: 0.055,
      })
        .to(
          split.chars,
          {
            yPercent: -115,
            opacity: 0,
            duration: 0.5,
            ease: 'power3.in',
            stagger: 0.03,
          },
          '+=0.32',
        )
        .to(
          overlay,
          {
            yPercent: -100,
            duration: 0.75,
            ease: 'power4.inOut',
          },
          '-=0.2',
        );
    }, overlayRef);

    return () => {
      ctx.revert();
      split?.revert();
    };
  }, [onComplete, reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--color-deep-blue)] text-[var(--color-warm-white)]"
    >
      <span
        ref={wordRef}
        className="font-display text-[clamp(3.5rem,13vw,9.5rem)] leading-none font-bold tracking-[-0.045em] select-none"
      >
        HANIN
      </span>
    </div>
  );
}
