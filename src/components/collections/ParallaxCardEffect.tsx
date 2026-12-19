import { Fragment, useEffect, useRef } from 'react';
import { useScroll } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Project } from '../../types/project';
import { ParallaxCardItem } from './ParallaxCardItem';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxCardEffectProps {
  projects: Project[];
  themeOffset?: number;
  onSeeMore: (project: Project) => void;
}

export function ParallaxCardEffect({
  projects,
  themeOffset = 0,
  onSeeMore,
}: ParallaxCardEffectProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useEffect(() => {
    const container = containerRef.current;
    const line = lineRef.current;
    if (!container || !line || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top 75%',
            end: 'bottom 80%',
            scrub: 0.4,
          },
        },
      );
    }, containerRef);

    return () => ctx.revert();
  }, [projects, reducedMotion]);

  const total = projects.length;

  return (
    <div ref={containerRef} className="relative pl-8 md:pl-12">
      {/* Background guide track */}
      <div
        aria-hidden="true"
        className="absolute top-6 bottom-8 left-2.5 w-0.5 bg-[var(--color-hairline-strong)] md:left-4"
      />
      {/* Animated Deep Blue scroll progress line */}
      <div
        ref={lineRef}
        aria-hidden="true"
        className="absolute top-6 bottom-8 left-2.5 w-0.5 origin-top bg-[var(--color-deep-blue)] md:left-4"
      />

      {projects.map((project, index) => {
        const targetScale = Math.max(0.9, 1 - (total - 1 - index) * 0.035);
        const start = total > 1 ? index / total : 0;

        return (
          <Fragment key={project.id}>
            {/* Non-sticky, non-scaled timeline bullet anchored in scroll flow like Education */}
            <div className="relative h-0" aria-hidden="true">
              <span
                style={{ top: `${24 + index * 10}px` }}
                className={`absolute -left-[31px] z-10 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[var(--color-deep-blue)] md:-left-[43px] md:h-6 md:w-6 ${
                  index % 2 === 0
                    ? 'bg-[var(--color-sky-blue)]'
                    : 'bg-[var(--color-lime-cream)]'
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-[var(--color-deep-blue)]" />
              </span>
            </div>

            <ParallaxCardItem
              project={project}
              index={index}
              themeIndex={index + themeOffset}
              progress={scrollYProgress}
              range={[start, 1]}
              targetScale={targetScale}
              onSeeMore={onSeeMore}
            />
          </Fragment>
        );
      })}
    </div>
  );
}
