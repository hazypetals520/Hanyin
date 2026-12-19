import { motion } from 'motion/react';
import { Mail } from 'lucide-react';
import type { ContactLinkItem, ContactPlatform } from '../../types/contact';

function BrandIcon({ platform }: { platform: ContactPlatform }) {
  switch (platform) {
    case 'github':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-8 w-8 fill-current md:h-9 md:w-9"
        >
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.13-3.2.69-3.87-1.35-3.87-1.35-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.03 11.03 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.67.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5Z" />
        </svg>
      );
    case 'whatsapp':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-8 w-8 fill-current md:h-9 md:w-9"
        >
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.26-1.38a9.87 9.87 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.76 14.01c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.42-.07.65.49.24.58.81 1.98.88 2.12.07.15.12.32.02.51-.09.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.15-.29.31-.12.6.17.29.74 1.22 1.59 1.98 1.1.98 2.02 1.28 2.31 1.42.29.15.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-8 w-8 fill-none stroke-current md:h-9 md:w-9"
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
          className="h-7 w-7 fill-current md:h-8 md:w-8"
        >
          <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
        </svg>
      );
    case 'spotify':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-current md:h-8 md:w-8"
        >
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm4.58 14.42a.75.75 0 0 1-1.03.25c-2.82-1.72-6.37-2.11-10.55-1.15a.75.75 0 0 1-.34-1.46c4.58-1.05 8.51-.6 11.67 1.33.36.22.47.68.25 1.03Zm1.22-2.72a.94.94 0 0 1-1.29.31c-3.23-1.99-8.16-2.56-11.98-1.4a.94.94 0 0 1-.55-1.79c4.37-1.33 9.8-.69 13.51 1.59.44.27.58.85.31 1.29Zm.11-2.83C14.03 8.57 7.64 8.36 3.94 9.48a1.12 1.12 0 1 1-.65-2.15c4.25-1.29 11.31-1.04 15.77 1.61a1.12 1.12 0 0 1-1.15 1.93Z" />
        </svg>
      );
    case 'email':
    default:
      return <Mail aria-hidden="true" className="h-8 w-8 md:h-9 md:w-9" strokeWidth={1.9} />;
  }
}

export function IconLink({ item }: { item: ContactLinkItem }) {
  return (
    <motion.a
      href={item.href}
      aria-label={item.accessibleLabel}
      target={item.external ? '_blank' : undefined}
      rel={item.external ? 'noopener noreferrer' : undefined}
      whileHover={{ y: -5, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
      className="group relative flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] text-[var(--color-deep-blue)] transition-colors duration-200 hover:bg-[var(--color-deep-blue)] hover:text-[var(--color-lime-cream)] md:h-28 md:w-28"
    >
      <BrandIcon platform={item.platform} />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 -right-2 h-4 w-4 rounded-full border border-[var(--color-deep-blue)] bg-[var(--color-sky-blue)] opacity-0 transition-opacity duration-200 group-hover:opacity-100"
      />
    </motion.a>
  );
}
