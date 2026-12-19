import { motion } from 'motion/react';
import { Award as AwardIcon, Maximize2 } from 'lucide-react';
import type { AwardAccent, AwardItem } from '../../types/award';

const accentBadge: Record<AwardAccent, string> = {
  sky: 'bg-[var(--color-sky-blue)] text-[var(--color-deep-blue)]',
  lime: 'bg-[var(--color-lime-cream)] text-[var(--color-deep-blue)]',
  coral: 'bg-[var(--color-coral)] text-[var(--color-ink)]',
};

interface AwardCardProps {
  award: AwardItem;
  onInspect: (award: AwardItem) => void;
}

export function AwardCard({ award, onInspect }: AwardCardProps) {
  return (
    <motion.article
      data-stagger-item
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', stiffness: 320, damping: 26 }}
      className="group grid grid-cols-1 items-stretch gap-5 rounded-[var(--card-radius)] border border-[var(--color-hairline-strong)] bg-[var(--color-warm-white)] p-5 transition-colors duration-200 hover:border-[var(--color-deep-blue)] md:grid-cols-12 md:gap-6 md:p-6"
    >
      {/* Oversized Ordinal Number */}
      <div className="flex items-start justify-between md:col-span-3 md:flex-col">
        <span className="font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-[0.85] font-bold tracking-[-0.04em] text-[var(--color-deep-blue)] transition-colors duration-200 group-hover:text-[var(--color-ink)]">
          {award.number}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border border-[var(--color-deep-blue)] px-3 py-1 font-sans text-xs font-bold tracking-[0.12em] uppercase ${accentBadge[award.accent]}`}
        >
          <AwardIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{award.rank}</span>
        </span>
      </div>

      {/* Competition / Award Title */}
      <div className="flex flex-col justify-between md:col-span-5">
        <div>
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] text-[var(--color-ink)]/60 uppercase">
            Achievement
          </p>
          <h3 className="font-display mt-1.5 text-2xl leading-[1.08] font-bold tracking-[-0.025em] text-[var(--color-deep-blue)] md:text-3xl">
            {award.title}
          </h3>
        </div>

        <p className="mt-4 font-sans text-xs text-[var(--color-ink)]/75 md:text-sm">
          {award.number} — {award.rank} · {award.title}
        </p>
      </div>

      {/* Certificate / Documentation Frame */}
      <div className="md:col-span-4">
        <button
          type="button"
          onClick={() => onInspect(award)}
          aria-label={`Inspect certificate frame for ${award.title}`}
          className="group/cert relative flex aspect-[4/3] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-dashed border-[var(--color-deep-blue)]/45 bg-[var(--color-warm-surface)] p-4 text-left transition-colors duration-200 hover:border-solid hover:border-[var(--color-deep-blue)] hover:bg-[var(--color-lime-cream)]/45"
        >
          {award.image ? (
            <img
              src={award.image}
              alt={award.imageAlt ?? `${award.title} certificate`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover/cert:scale-105"
            />
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="font-display text-[11px] font-bold tracking-[0.15em] text-[var(--color-deep-blue)] uppercase">
                  Certificate Frame
                </span>
                <Maximize2
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--color-deep-blue)]/70 transition-transform duration-200 group-hover/cert:scale-110"
                />
              </div>
              <div className="space-y-1">
                <p className="font-sans text-xs font-semibold text-[var(--color-deep-blue)]">
                  Documentation Placeholder
                </p>
                <p className="font-sans text-[11px] text-[var(--color-ink)]/65">
                  Add certificate image in <code className="font-mono">src/data/awards.ts</code>
                </p>
              </div>
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}
