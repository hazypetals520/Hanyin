import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'accent';
  className?: string;
  type?: 'button' | 'submit';
  ariaLabel?: string;
}

const variantClasses = {
  primary:
    'bg-[var(--color-deep-blue)] text-[var(--color-warm-white)] hover:bg-[var(--color-sky-blue)] hover:text-[var(--color-deep-blue)] border border-transparent',
  secondary:
    'bg-transparent text-[var(--color-deep-blue)] border border-[var(--color-deep-blue)] hover:bg-[var(--color-lime-cream)] hover:border-[var(--color-deep-blue)]',
  accent:
    'bg-[var(--color-lime-cream)] text-[var(--color-deep-blue)] border border-[var(--color-deep-blue)] hover:bg-[var(--color-sky-blue)]',
};

export function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  ariaLabel,
}: ButtonProps) {
  const baseClass = `inline-flex min-h-11 items-center justify-center gap-2.5 rounded-[18px] px-6 py-3 font-sans text-sm font-semibold tracking-wide transition-colors duration-200 ${variantClasses[variant]} ${className}`;

  if (to) {
    return (
      <motion.div className="inline-block" whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
        <Link to={to} aria-label={ariaLabel} className={baseClass}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.a
        href={href}
        aria-label={ariaLabel}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className={baseClass}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className={`cursor-pointer ${baseClass}`}
    >
      {children}
    </motion.button>
  );
}
