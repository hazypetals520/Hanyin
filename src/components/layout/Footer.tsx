import { useLenis } from '../../hooks/useLenis';
import { BackToTop } from './BackToTop';

export function Footer() {
  const { scrollToSection } = useLenis();

  return (
    <footer className="border-t border-[var(--color-hairline)] bg-[var(--color-warm-white)]">
      <div className="editorial-container flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center md:py-12">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-[var(--color-deep-blue)] transition-opacity hover:opacity-75"
        >
          HANIN
        </a>

        <BackToTop />
      </div>
    </footer>
  );
}
