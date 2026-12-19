import { RevealWords } from '../animation/RevealWords';
import { ScrollReveal } from '../animation/ScrollReveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: 'h1' | 'h2';
  immediate?: boolean;
  titleId?: string;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
  bordered?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  as = 'h1',
  immediate = false,
  titleId,
  align = 'center',
  tone = 'light',
  bordered = true,
}: SectionHeadingProps) {
  const isDark = tone === 'dark';
  const headingSize =
    as === 'h1'
      ? 'text-[clamp(2.5rem,5vw,4.25rem)] leading-[0.92] tracking-[-0.04em]'
      : 'text-[clamp(2rem,4vw,3.15rem)] leading-[0.96] tracking-[-0.03em]';

  const isCentered = align === 'center';

  return (
    <header
      className={`${bordered ? 'border-b border-[var(--color-hairline)] pb-6 md:pb-8' : 'pb-2'} ${
        isCentered ? 'text-center' : ''
      }`}
    >
      {eyebrow ? (
        <ScrollReveal immediate={immediate} y={14}>
          <div
            className={`mb-3 inline-flex items-center gap-2.5 ${
              isCentered ? 'justify-center' : ''
            }`}
          >
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full bg-[var(--color-sky-blue)] ring-2 ring-[var(--color-deep-blue)]"
            />
            <span
              className={`font-sans text-xs font-semibold tracking-[0.18em] uppercase ${
                isDark ? 'text-[var(--color-lime-cream)]' : 'text-[var(--color-deep-blue)]'
              }`}
            >
              {eyebrow}
            </span>
          </div>
        </ScrollReveal>
      ) : null}

      <RevealWords
        text={title}
        as={as}
        id={titleId}
        tabIndex={as === 'h1' ? -1 : undefined}
        immediate={immediate}
        className={`font-display font-bold ${
          isDark ? 'text-[var(--color-warm-white)]' : 'text-[var(--color-deep-blue)]'
        } ${headingSize}`}
      />

      {subtitle ? (
        <ScrollReveal immediate={immediate} delay={0.14} y={18}>
          <p
            className={`mt-4 max-w-xl font-sans text-sm leading-[1.6] md:text-base ${
              isDark ? 'text-[var(--color-warm-white)]/80' : 'text-[var(--color-ink)]/80'
            } ${isCentered ? 'mx-auto' : ''}`}
          >
            {subtitle}
          </p>
        </ScrollReveal>
      ) : null}
    </header>
  );
}
