import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { useLenis } from '../../hooks/useLenis';
import { navItems, type SectionId } from '../../data/navigation';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const { stopScroll, startScroll, scrollToSection } = useLenis();

  useEffect(() => {
    if (isOpen) {
      stopScroll();
    } else {
      startScroll();
    }
    return () => startScroll();
  }, [isOpen, stopScroll, startScroll]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleNavigate = (sectionId: SectionId) => {
    startScroll();
    onClose();
    requestAnimationFrame(() => {
      scrollToSection(sectionId);
    });
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          data-lenis-prevent
          initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.44, ease: [0.22, 1, 0.36, 1] }}
          className="dark-surface fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overscroll-contain bg-[var(--color-deep-blue)] px-[var(--page-padding)] py-6 text-[var(--color-warm-white)]"
        >
          {/* Overlay Header */}
          <div className="mx-auto flex w-full max-w-[var(--max-content-width)] items-center justify-between">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavigate('home');
              }}
              className="font-display text-xl font-bold tracking-tight text-[var(--color-warm-white)]"
            >
              HANIN
            </a>

            <motion.button
              type="button"
              onClick={onClose}
              autoFocus
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              aria-label="Close navigation menu"
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[18px] border border-[var(--color-warm-white)]/35 bg-[var(--color-ink)]/35 px-5 py-2.5 font-sans text-xs font-semibold tracking-[0.16em] text-[var(--color-warm-white)] uppercase transition-colors hover:border-[var(--color-lime-cream)] hover:bg-[var(--color-lime-cream)] hover:text-[var(--color-deep-blue)]"
            >
              <span>CLOSE</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          </div>

          {/* Primary Anchor Links */}
          <nav
            aria-label="Primary overlay navigation"
            className="mx-auto my-auto w-full max-w-[var(--max-content-width)] py-8"
          >
            <ul className="divide-y divide-[var(--color-hairline-light)] border-y border-[var(--color-hairline-light)]">
              {navItems.map((item, idx) => (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + idx * 0.045, duration: 0.35 }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavigate(item.id);
                    }}
                    className="group flex items-baseline justify-between gap-4 py-4 text-[var(--color-warm-white)] transition-colors hover:text-[var(--color-sky-blue)] md:py-6"
                  >
                    <div className="flex items-baseline gap-4 md:gap-8">
                      <span className="font-display text-sm font-semibold tracking-[0.18em] text-[var(--color-sky-blue)] md:text-base">
                        {item.code}
                      </span>
                      <span className="font-display text-[clamp(2.25rem,6vw,5rem)] leading-[0.95] font-bold tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="hidden font-sans text-xs tracking-[0.14em] text-[var(--color-warm-white)]/65 uppercase sm:inline">
                        {item.note}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 opacity-60 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 md:h-7 md:w-7"
                      />
                    </div>
                  </a>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Overlay Footer Note */}
          <div className="mx-auto flex w-full max-w-[var(--max-content-width)] flex-wrap items-center justify-between gap-4 font-sans text-xs tracking-[0.14em] text-[var(--color-warm-white)]/70 uppercase">
            <span>HANIN</span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
