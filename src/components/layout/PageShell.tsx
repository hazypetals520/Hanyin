import { useState, type ReactNode } from 'react';
import { Navbar } from './Navbar';
import { MenuOverlay } from './MenuOverlay';
import { Footer } from './Footer';
import { CustomCursor } from '../ui/CustomCursor';
import { SoundToggle } from '../ui/SoundToggle';

export function PageShell({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--color-warm-white)] text-[var(--color-ink)]">
      <CustomCursor />

      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <Navbar isMenuOpen={isMenuOpen} onOpenMenu={() => setIsMenuOpen(true)} />

      <div className="flex flex-1 flex-col" inert={isMenuOpen || undefined}>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>

      <SoundToggle />

      <MenuOverlay isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
    </div>
  );
}
