import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger, SplitText);

interface RevealWordsProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  immediate?: boolean;
  delay?: number;
  stagger?: number;
  id?: string;
  tabIndex?: number;
}

/**
 * GSAP SplitText + ScrollTrigger headline reveal.
 * Replays smoothly whenever the heading enters the viewport on scroll.
 */
export function RevealWords({
  text,
  as: Tag = 'h2',
  className = '',
  immediate = false,
  delay = 0,
  stagger = 0.045,
  id,
  tabIndex,
}: RevealWordsProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    let split: SplitText | null = null;
    const ctx = gsap.context(() => {
      split = SplitText.create(el, {
        type: 'words,chars',
        mask: 'words',
      });

      const targets = split.chars.length > 0 ? split.chars : split.words;
      if (!targets.length) return;

      const animConfig: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.72,
        ease: 'power3.out',
        stagger: split.chars.length > 0 ? 0.024 : stagger,
        delay,
      };

      gsap.set(targets, { yPercent: 115, opacity: 0 });

      if (!immediate) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: 'top 90%',
          end: 'bottom 10%',
          toggleActions: 'play none none reset',
        };
      }

      gsap.to(targets, animConfig);
    }, containerRef);

    return () => {
      ctx.revert();
      split?.revert();
    };
  }, [text, immediate, delay, stagger, reducedMotion]);

  return (
    <Tag
      ref={containerRef as never}
      id={id}
      tabIndex={tabIndex}
      className={className}
    >
      {text}
    </Tag>
  );
}
