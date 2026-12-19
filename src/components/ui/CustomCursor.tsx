import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function CustomCursor() {
  const reducedMotion = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;
    const finePointerQuery = window.matchMedia('(pointer: fine)');
    if (!finePointerQuery.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.documentElement.classList.add('has-custom-cursor');

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isHovering = false;
    let isPressed = false;
    let rafId = 0;

    const applyDot = () => {
      const dotScale = isPressed ? 0.7 : isHovering ? 0.65 : 1;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%) scale(${dotScale})`;
      if (isVisible) {
        dot.style.opacity = '1';
      }
    };

    const render = () => {
      ringX += (targetX - ringX) * 0.42;
      ringY += (targetY - ringY) * 0.42;

      const ringScale = isPressed ? 0.8 : isHovering ? 1.55 : 1;

      applyDot();
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;

      if (isVisible) {
        ring.style.opacity = isHovering ? '0.95' : '0.65';
      }

      if (Math.abs(targetX - ringX) > 0.15 || Math.abs(targetY - ringY) > 0.15) {
        rafId = requestAnimationFrame(render);
      } else {
        ringX = targetX;
        ringY = targetY;
        ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
        rafId = 0;
      }
    };

    const kick = () => {
      if (!rafId) rafId = requestAnimationFrame(render);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!isVisible) {
        isVisible = true;
        ringX = targetX;
        ringY = targetY;
      }
      const el = event.target as HTMLElement | null;
      isHovering = Boolean(
        el?.closest('a, button, [role="button"], [role="tab"], [data-record], input, textarea'),
      );
      // Update inner dot immediately for zero perceived lag
      applyDot();
      kick();
    };

    const onPointerDown = () => {
      isPressed = true;
      kick();
    };

    const onPointerUp = () => {
      isPressed = false;
      kick();
    };

    const onPointerLeave = () => {
      isVisible = false;
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onPointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[120] hidden md:block">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 h-9 w-9 rounded-full border-2 border-[var(--color-deep-blue)]/75 bg-[var(--color-sky-blue)]/10 opacity-0 mix-blend-normal transition-[opacity,border-color,background-color] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-[var(--color-deep-blue)] opacity-0 transition-opacity duration-150 will-change-transform"
      />
    </div>
  );
}
