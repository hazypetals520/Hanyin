import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Mail } from 'lucide-react';
import { contactCopy, contactLinks } from '../../data/contact';
import { ScrollGradientReveal } from '../ui/scroll-gradient-reveal';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import type { ContactPlatform } from '../../types/contact';

function ContactPlatformIcon({ platform }: { platform: ContactPlatform }) {
  switch (platform) {
    case 'github':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current md:h-6 md:w-6"
        >
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.13-3.2.69-3.87-1.35-3.87-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current md:h-6 md:w-6"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38a9.87 9.87 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.76 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.42-.07.65.49.24.58.81 1.98.88 2.12.07.15.12.32.02.51-.09.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.15-.29.31-.12.6.17.29.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.31 1.42.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-none stroke-current md:h-6 md:w-6"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
          <circle cx="12" cy="12" r="4.25" />
          <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current md:h-6 md:w-6"
        >
          <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'spotify':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current md:h-6 md:w-6"
        >
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.15a.75.75 0 0 1-.34-1.46c4.58-1.05 8.51-.6 11.67 1.33.36.22.47.68.25 1.03Zm1.22-2.72a.94.94 0 0 1-1.29.31c-3.23-1.99-8.16-2.56-11.98-1.4a.94.94 0 0 1-.55-1.79c4.37-1.33 9.8-.69 13.51 1.59.44.27.58.85.31 1.29Zm.11-2.83C14.03 8.57 7.64 8.36 3.94 9.48a1.12 1.12 0 1 1-.65-2.15c4.25-1.29 11.31-1.04 15.77 1.61a1.12 1.12 0 0 1-1.15 1.93Z" />
        </svg>
      );
    case 'email':
    default:
      return (
        <Mail
          aria-hidden="true"
          className="h-5 w-5 md:h-6 md:w-6"
          strokeWidth={1.9}
        />
      );
  }
}

const FLOATING_POSITIONS = [
  'top-[16%] left-[7%] -rotate-6 lg:top-[20%] lg:left-[12%]',
  'top-[14%] right-[7%] rotate-6 lg:top-[18%] lg:right-[13%]',
  'bottom-[20%] left-[6%] rotate-3 lg:bottom-[22%] lg:left-[14%]',
  'bottom-[18%] right-[7%] -rotate-6 lg:bottom-[23%] lg:right-[13%]',
  'top-[50%] right-[4%] rotate-3 lg:top-[44%] lg:right-[7%]',
  'top-[50%] left-[4%] -rotate-3 lg:top-[44%] lg:left-[7%]',
] as const;

function CursorTrackingEyes() {
  const reducedMotion = useReducedMotion();
  const leftPupilRef = useRef<HTMLSpanElement>(null);
  const rightPupilRef = useRef<HTMLSpanElement>(null);
  const leftEyeRef = useRef<HTMLDivElement>(null);
  const rightEyeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion) return;

    let rafId = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;

    const updateEye = (
      eyeEl: HTMLDivElement | null,
      pupilEl: HTMLSpanElement | null,
    ) => {
      if (!eyeEl || !pupilEl) return;
      const rect = eyeEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = pointerX - cx;
      const dy = pointerY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxX = rect.width * 0.22;
      const maxY = rect.height * 0.24;
      const factor = Math.min(1, dist / 220);
      const tx = (dx / dist) * maxX * factor;
      const ty = (dy / dist) * maxY * factor;
      pupilEl.style.transform = `translate(-50%, -50%) translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
    };

    const tick = () => {
      rafId = 0;
      updateEye(leftEyeRef.current, leftPupilRef.current);
      updateEye(rightEyeRef.current, rightPupilRef.current);
    };

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center gap-2 sm:gap-3"
    >
      {[
        { eyeRef: leftEyeRef, pupilRef: leftPupilRef },
        { eyeRef: rightEyeRef, pupilRef: rightPupilRef },
      ].map(({ eyeRef, pupilRef }, idx) => (
        <div
          key={idx}
          ref={eyeRef}
          className="relative h-24 w-16 overflow-hidden rounded-full border-2 border-[var(--color-deep-blue)]/20 bg-[var(--color-warm-white)] shadow-[0_14px_34px_rgba(14,35,117,0.14)] sm:h-32 sm:w-22 md:h-40 md:w-26"
        >
          <span
            ref={pupilRef}
            className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-ink)] transition-transform duration-75 ease-out sm:h-10 sm:w-10 md:h-12 md:w-12"
          >
            <span className="absolute top-1.5 left-2 h-2 w-2 rounded-full bg-[var(--color-warm-white)]/90 sm:top-2 sm:left-2.5 sm:h-2.5 sm:w-2.5" />
          </span>
        </div>
      ))}
    </div>
  );
}

export function ContactSection() {
  const reducedMotion = useReducedMotion();

  const overlayContent = (
    <div className="relative flex h-full w-full flex-col items-center justify-center px-5 pb-8 sm:px-8">
      {/* Main editorial headline raised slightly with full name subtitle */}
      <div className="relative z-10 -mt-6 text-center sm:-mt-10 md:-mt-12">
        <h2
          id="contact-title"
          className="font-display text-[clamp(2.1rem,5.8vw,4.75rem)] leading-[0.94] font-bold tracking-[-0.04em] text-[var(--color-deep-blue)]"
        >
          <span className="block">{contactCopy.headline}</span>
          <span className="block">{contactCopy.headlineAccent}</span>
        </h2>
        <p className="mt-3 font-sans text-xs font-semibold tracking-[0.16em] text-[var(--color-deep-blue)]/75 uppercase sm:text-sm">
          Hanin Maryam Khairunnisa
        </p>
      </div>

      {/* Two expressive eyes whose pupils follow the user's cursor */}
      <div className="relative z-10 mt-5 sm:mt-6">
        <CursorTrackingEyes />
      </div>

      {/* Primary Start Conversation button with hover-revealed arrow */}
      <div className="relative z-20 mt-6 sm:mt-7">
        <a
          href="mailto:haaninkhairunnisa@gmail.com"
          aria-label="Start a conversation with Hanin via email"
          className="group inline-flex min-h-12 items-center justify-center rounded-[18px] border-2 border-[var(--color-deep-blue)] bg-[var(--color-deep-blue)] px-6 py-3 font-sans text-xs font-bold tracking-[0.14em] text-[var(--color-warm-white)] uppercase shadow-[0_12px_28px_rgba(14,35,117,0.18)] transition-all duration-300 hover:bg-[var(--color-warm-white)] hover:text-[var(--color-deep-blue)] sm:px-7 sm:text-sm"
        >
          <span>Start Conversation</span>
          <span
            aria-hidden="true"
            className="inline-flex w-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:ml-2.5 group-hover:w-4 group-hover:opacity-100 group-focus-visible:ml-2.5 group-focus-visible:w-4 group-focus-visible:opacity-100"
          >
            <ArrowRight className="h-4 w-4 shrink-0" />
          </span>
        </a>
      </div>

      {/* Floating icon-only contact buttons (desktop/tablet-lg float; phone/tablet tidy row) */}
      <ul
        aria-label="Contact channels"
        className="relative z-20 mt-7 flex flex-wrap items-center justify-center gap-3 lg:static lg:mt-0"
      >
        {contactLinks.map((item, idx) => {
          const floatPos = FLOATING_POSITIONS[idx % FLOATING_POSITIONS.length];
          return (
            <motion.li
              key={item.id}
              className={`lg:absolute ${floatPos}`}
              animate={
                reducedMotion
                  ? undefined
                  : { y: [0, idx % 2 === 0 ? -7 : 7, 0] }
              }
              transition={
                reducedMotion
                  ? undefined
                  : {
                      duration: 4.2 + (idx % 3) * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }
              }
            >
              <a
                href={item.href}
                aria-label={item.accessibleLabel}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group relative inline-flex h-12 w-12 items-center justify-center rounded-[18px] border-2 border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] text-[var(--color-deep-blue)] shadow-[0_10px_24px_rgba(14,35,117,0.16)] transition-all duration-200 hover:-translate-y-1 hover:bg-[var(--color-deep-blue)] hover:text-[var(--color-lime-cream)] sm:h-14 sm:w-14 lg:h-16 lg:w-16"
              >
                <ContactPlatformIcon platform={item.platform} />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 translate-y-1 rounded-[10px] bg-[var(--color-deep-blue)] px-2.5 py-1 font-sans text-[11px] font-bold tracking-[0.06em] whitespace-nowrap text-[var(--color-warm-white)] opacity-0 shadow-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                >
                  {item.displayName}
                </span>
              </a>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <ScrollGradientReveal
      id="contact"
      label="Contact Hanin"
      beforeColor="#f7f5ee"
      gradient={['#95b1ee', '#70c8ff', '#e6f49b']}
      afterColor="#e6f49b"
      scrollLength={2.1}
      waveHeight={0.62}
      waveWidth={0.34}
      wavePosition={0.5}
      softness={0.34}
      grain={4}
      smoothness={0.14}
      beforeText={contactCopy.beforeLine1}
      beforeText2={contactCopy.beforeLine2}
      beforeTextColor="#0e2375"
      beforeTextColor2="rgba(14, 35, 117, 0.52)"
      beforePosition="center"
      fontSize={52}
      tabletFontSize={44}
      phoneFontSize={32}
      fontWeight={700}
      fontFamily="'Space Grotesk', system-ui, sans-serif"
      afterContent={overlayContent}
    />
  );
}
