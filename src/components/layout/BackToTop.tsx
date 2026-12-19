import { motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { useLenis } from '../../hooks/useLenis';

export function BackToTop() {
  const { scrollToTop } = useLenis();

  return (
    <motion.button
      type="button"
      onClick={scrollToTop}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="group inline-flex min-h-11 cursor-pointer items-center gap-2.5 rounded-[18px] border border-[var(--color-deep-blue)] bg-[var(--color-warm-white)] px-5 py-2.5 font-sans text-xs font-bold tracking-[0.16em] text-[var(--color-deep-blue)] uppercase transition-colors duration-200 hover:bg-[var(--color-deep-blue)] hover:text-[var(--color-lime-cream)]"
    >
      <span>BACK TO TOP</span>
      <ArrowUp
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5"
      />
    </motion.button>
  );
}
