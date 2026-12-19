import { useRef, type KeyboardEvent } from 'react';
import { motion } from 'motion/react';

export interface SwitcherOption<T extends string> {
  id: T;
  code: string;
  label: string;
}

interface CategorySwitcherProps<T extends string> {
  options: readonly SwitcherOption<T>[];
  activeId: T;
  onChange: (id: T) => void;
  ariaLabel: string;
  layoutGroupId: string;
  tone?: 'light' | 'dark';
}

export function CategorySwitcher<T extends string>({
  options,
  activeId,
  onChange,
  ariaLabel,
  layoutGroupId,
  tone = 'light',
}: CategorySwitcherProps<T>) {
  const isDark = tone === 'dark';
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % options.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + options.length) % options.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = options.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      const nextOption = options[nextIndex];
      onChange(nextOption.id);
      buttonRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={`inline-flex shrink-0 flex-wrap items-center gap-1.5 rounded-2xl p-1.5 sm:flex-nowrap ${
        isDark
          ? 'bg-[#0b1126]/35'
          : 'border border-[var(--color-hairline-strong)] bg-[var(--color-warm-surface)]'
      }`}
    >
      {options.map((option, index) => {
        const isActive = option.id === activeId;
        return (
          <button
            key={option.id}
            ref={(el) => {
              buttonRefs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${layoutGroupId}-${option.id}`}
            aria-selected={isActive}
            aria-controls={`panel-${layoutGroupId}-${option.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(option.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`relative z-0 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 font-sans text-sm font-semibold tracking-tight whitespace-nowrap transition-colors duration-200 md:px-5 ${
              isDark
                ? isActive
                  ? 'text-[var(--color-deep-blue)]'
                  : 'text-[var(--color-warm-white)]/80 hover:text-[var(--color-warm-white)]'
                : isActive
                  ? 'text-[var(--color-warm-white)]'
                  : 'text-[var(--color-deep-blue)] hover:text-[var(--color-ink)]'
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId={`active-pill-${layoutGroupId}`}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className={`absolute inset-0 -z-10 rounded-xl ${
                  isDark ? 'bg-[var(--color-lime-cream)]' : 'bg-[var(--color-deep-blue)]'
                }`}
              />
            ) : null}
            <span
              className={`font-display text-xs tracking-[0.14em] ${
                isDark
                  ? isActive
                    ? 'text-[var(--color-deep-blue)]/80'
                    : 'text-[var(--color-sky-blue)]'
                  : isActive
                    ? 'text-[var(--color-lime-cream)]'
                    : 'text-[var(--color-deep-blue)]/65'
              }`}
            >
              {option.code}.
            </span>
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
