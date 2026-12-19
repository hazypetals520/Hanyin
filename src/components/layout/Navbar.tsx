import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Plus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLenis } from '../../hooks/useLenis';

gsap.registerPlugin(ScrollTrigger);

interface NavbarProps {
  isMenuOpen: boolean;
  onOpenMenu: () => void;
}

export function Navbar({ isMenuOpen, onOpenMenu }: NavbarProps) {
  const { scrollToSection } = useLenis();
  const [onDarkSection, setOnDarkSection] = useState(false);

  useEffect(() => {
    const educationEl = document.getElementById('education');
    if (!educationEl) return;

    const trigger = ScrollTrigger.create({
      trigger: educationEl,
      start: 'top 44px',
      end: 'bottom 44px',
      onToggle: (self) => setOnDarkSection(self.isActive),
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <div className="editorial-container flex h-20 items-center justify-between">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className={`pointer-events-auto inline-flex min-h-11 items-center gap-1.5 font-display text-xl font-bold tracking-tight transition-colors duration-200 hover:opacity-75 md:text-2xl ${
            onDarkSection ? 'text-[var(--color-warm-white)]' : 'text-[var(--color-deep-blue)]'
          }`}
        >
          <span>HANIN</span>
        </a>

        <motion.button
          type="button"
          onClick={onOpenMenu}
          aria-expanded={isMenuOpen}
          aria-label="Open navigation menu"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className={`pointer-events-auto inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[18px] border bg-transparent px-4 py-2 font-sans text-xs font-bold tracking-[0.16em] uppercase transition-colors duration-200 ${
            onDarkSection
              ? 'border-[var(--color-warm-white)] text-[var(--color-warm-white)] hover:border-[var(--color-lime-cream)] hover:bg-[var(--color-lime-cream)] hover:text-[var(--color-deep-blue)]'
              : 'border-[var(--color-deep-blue)] text-[var(--color-deep-blue)] hover:bg-[var(--color-lime-cream)]'
          }`}
        >
          <span>MENU</span>
          <span
            aria-hidden="true"
            className={`flex h-4 w-4 items-center justify-center rounded-full transition-colors duration-200 ${
              onDarkSection
                ? 'bg-[var(--color-lime-cream)] text-[var(--color-deep-blue)]'
                : 'bg-[var(--color-deep-blue)] text-[var(--color-warm-white)]'
            }`}
          >
            <Plus className="h-2.5 w-2.5" strokeWidth={2.75} />
          </span>
        </motion.button>
      </div>
    </header>
  );
}
